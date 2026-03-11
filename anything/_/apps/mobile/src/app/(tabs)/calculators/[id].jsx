import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import useAppFonts from "../../../hooks/useAppFonts";

// Utility: Format number as currency
const formatCurrency = (value) => {
  if (value === null || value === undefined || isNaN(value)) return "$0.00";
  return "$" + value.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Utility: Parse input to number
const parseNumber = (text) => {
  const num = parseFloat(text.replace(/[^0-9.]/g, ""));
  return isNaN(num) ? 0 : num;
};

// Core calculation function
const calculateFutureValue = (pv, pmt, years, annualReturn) => {
  const r = annualReturn / 100 / 12; // Monthly rate
  const n = years * 12; // Total months

  let fv;
  if (r === 0) {
    // Edge case: 0% return
    fv = pv + pmt * n;
  } else {
    // Standard formula with monthly compounding
    fv = pv * Math.pow(1 + r, n) + pmt * ((Math.pow(1 + r, n) - 1) / r);
  }

  const contributed = pv + pmt * n;
  const growth = fv - contributed;

  return { fv, contributed, growth };
};

export default function CalculatorDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id, title } = useLocalSearchParams();
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) return null;

  if (id === "compound-growth") {
    return <CompoundGrowthCalculator insets={insets} router={router} />;
  } else if (id === "roth-ira") {
    return <RothIRACalculator insets={insets} router={router} />;
  } else if (id === "start-now-vs-later") {
    return <StartNowVsLaterCalculator insets={insets} router={router} />;
  }

  return null;
}

// CALCULATOR 1: Compound Growth
function CompoundGrowthCalculator({ insets, router }) {
  const [startingAmount, setStartingAmount] = useState("1000");
  const [monthlyContribution, setMonthlyContribution] = useState("200");
  const [years, setYears] = useState("20");
  const [annualReturn, setAnnualReturn] = useState("8");
  const [results, setResults] = useState(null);

  const handleCalculate = () => {
    const pv = parseNumber(startingAmount);
    const pmt = parseNumber(monthlyContribution);
    const yrs = parseNumber(years);
    const ret = parseNumber(annualReturn);

    if (pv < 0 || pmt < 0 || yrs < 0) {
      return; // Skip negative values
    }

    const result = calculateFutureValue(pv, pmt, yrs, ret);
    setResults(result);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={{ flex: 1, paddingTop: insets.top }}>
        <StatusBar style="dark" />

        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: "#F0F0F5",
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "#F8FAFC",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowLeft size={20} color="#1A1A2E" />
          </TouchableOpacity>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 16,
              color: "#1A1A2E",
              marginLeft: 12,
            }}
          >
            Compound Growth
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 24,
            paddingBottom: insets.bottom + 24,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Inputs */}
          <InputField
            label="Starting Amount"
            value={startingAmount}
            onChangeText={setStartingAmount}
            placeholder="1000"
            keyboardType="numeric"
          />
          <InputField
            label="Monthly Contribution"
            value={monthlyContribution}
            onChangeText={setMonthlyContribution}
            placeholder="200"
            keyboardType="numeric"
          />
          <InputField
            label="Years"
            value={years}
            onChangeText={setYears}
            placeholder="20"
            keyboardType="numeric"
          />
          <InputField
            label="Expected Annual Return (%)"
            value={annualReturn}
            onChangeText={setAnnualReturn}
            placeholder="8"
            keyboardType="numeric"
          />

          {/* Calculate Button */}
          <TouchableOpacity
            onPress={handleCalculate}
            activeOpacity={0.8}
            style={{
              backgroundColor: "#6EC6FF",
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: "center",
              marginTop: 8,
              marginBottom: 24,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              Calculate
            </Text>
          </TouchableOpacity>

          {/* Results */}
          {results && (
            <ResultsPanel
              finalValue={results.fv}
              contributed={results.contributed}
              growth={results.growth}
            />
          )}

          {/* Disclaimer */}
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 12,
              color: "#B0BEC5",
              textAlign: "center",
              marginTop: 16,
              lineHeight: 18,
            }}
          >
            Estimates only. Returns are not guaranteed.
          </Text>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

// CALCULATOR 2: Roth IRA
function RothIRACalculator({ insets, router }) {
  const [currentAge, setCurrentAge] = useState("25");
  const [retirementAge, setRetirementAge] = useState("65");
  const [startingAmount, setStartingAmount] = useState("0");
  const [monthlyContribution, setMonthlyContribution] = useState("300");
  const [annualReturn, setAnnualReturn] = useState("8");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    const currAge = parseNumber(currentAge);
    const retAge = parseNumber(retirementAge);
    const pv = parseNumber(startingAmount);
    const pmt = parseNumber(monthlyContribution);
    const ret = parseNumber(annualReturn);

    const yrs = retAge - currAge;
    if (yrs <= 0) {
      setError("Retirement age must be greater than current age.");
      setResults(null);
      return;
    }

    if (currAge < 0 || retAge < 0 || pv < 0 || pmt < 0) {
      return; // Skip negative values
    }

    const result = calculateFutureValue(pv, pmt, yrs, ret);
    setResults(result);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={{ flex: 1, paddingTop: insets.top }}>
        <StatusBar style="dark" />

        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: "#F0F0F5",
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "#F8FAFC",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowLeft size={20} color="#1A1A2E" />
          </TouchableOpacity>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 16,
              color: "#1A1A2E",
              marginLeft: 12,
            }}
          >
            Roth IRA
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 24,
            paddingBottom: insets.bottom + 24,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Inputs */}
          <InputField
            label="Current Age"
            value={currentAge}
            onChangeText={setCurrentAge}
            placeholder="25"
            keyboardType="numeric"
          />
          <InputField
            label="Retirement Age"
            value={retirementAge}
            onChangeText={setRetirementAge}
            placeholder="65"
            keyboardType="numeric"
          />
          <InputField
            label="Starting Amount (optional)"
            value={startingAmount}
            onChangeText={setStartingAmount}
            placeholder="0"
            keyboardType="numeric"
          />
          <InputField
            label="Monthly Contribution"
            value={monthlyContribution}
            onChangeText={setMonthlyContribution}
            placeholder="300"
            keyboardType="numeric"
          />
          <InputField
            label="Expected Annual Return (%)"
            value={annualReturn}
            onChangeText={setAnnualReturn}
            placeholder="8"
            keyboardType="numeric"
          />

          {/* Error Message */}
          {error ? (
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: "#FF5252",
                marginBottom: 12,
              }}
            >
              {error}
            </Text>
          ) : null}

          {/* Calculate Button */}
          <TouchableOpacity
            onPress={handleCalculate}
            activeOpacity={0.8}
            style={{
              backgroundColor: "#6EC6FF",
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: "center",
              marginTop: 8,
              marginBottom: 24,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              Calculate
            </Text>
          </TouchableOpacity>

          {/* Results */}
          {results && (
            <ResultsPanel
              finalValue={results.fv}
              contributed={results.contributed}
              growth={results.growth}
              customTitle="Estimated Value at Retirement"
            />
          )}

          {/* Note */}
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 12,
              color: "#8A94A6",
              textAlign: "center",
              marginTop: 16,
              lineHeight: 18,
            }}
          >
            Contribution limits may apply. Check current IRS rules.
          </Text>

          {/* Disclaimer */}
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 12,
              color: "#B0BEC5",
              textAlign: "center",
              marginTop: 8,
              lineHeight: 18,
            }}
          >
            Estimates only. Returns are not guaranteed.
          </Text>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

// CALCULATOR 3: Start Now vs Start Later
function StartNowVsLaterCalculator({ insets, router }) {
  const [monthlyContribution, setMonthlyContribution] = useState("200");
  const [annualReturn, setAnnualReturn] = useState("8");
  const [totalYears, setTotalYears] = useState("30");
  const [delayYears, setDelayYears] = useState("5");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    setError("");
    const pmt = parseNumber(monthlyContribution);
    const ret = parseNumber(annualReturn);
    const total = parseNumber(totalYears);
    const delay = parseNumber(delayYears);

    if (pmt < 0 || total < 0 || delay < 0) {
      return; // Skip negative values
    }

    const yearsLater = total - delay;
    if (yearsLater <= 0) {
      setError("Delay years must be less than total years.");
      setResults(null);
      return;
    }

    // Scenario A: Start Now
    const resultNow = calculateFutureValue(0, pmt, total, ret);

    // Scenario B: Start Later
    const resultLater = calculateFutureValue(0, pmt, yearsLater, ret);

    setResults({
      now: resultNow,
      later: resultLater,
      difference: resultNow.fv - resultLater.fv,
    });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={{ flex: 1, paddingTop: insets.top }}>
        <StatusBar style="dark" />

        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: "#F0F0F5",
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: "#F8FAFC",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowLeft size={20} color="#1A1A2E" />
          </TouchableOpacity>
          <Text
            style={{
              fontFamily: "Inter_600SemiBold",
              fontSize: 16,
              color: "#1A1A2E",
              marginLeft: 12,
            }}
          >
            Start Now vs Start Later
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 24,
            paddingBottom: insets.bottom + 24,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Inputs */}
          <InputField
            label="Monthly Contribution"
            value={monthlyContribution}
            onChangeText={setMonthlyContribution}
            placeholder="200"
            keyboardType="numeric"
          />
          <InputField
            label="Annual Return (%)"
            value={annualReturn}
            onChangeText={setAnnualReturn}
            placeholder="8"
            keyboardType="numeric"
          />
          <InputField
            label="Total Years Investing"
            value={totalYears}
            onChangeText={setTotalYears}
            placeholder="30"
            keyboardType="numeric"
          />
          <InputField
            label="Delay Years"
            value={delayYears}
            onChangeText={setDelayYears}
            placeholder="5"
            keyboardType="numeric"
          />

          {/* Error Message */}
          {error ? (
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: "#FF5252",
                marginBottom: 12,
              }}
            >
              {error}
            </Text>
          ) : null}

          {/* Calculate Button */}
          <TouchableOpacity
            onPress={handleCalculate}
            activeOpacity={0.8}
            style={{
              backgroundColor: "#6EC6FF",
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: "center",
              marginTop: 8,
              marginBottom: 24,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              Calculate
            </Text>
          </TouchableOpacity>

          {/* Results */}
          {results && (
            <View>
              {/* Start Now Card */}
              <View
                style={{
                  backgroundColor: "#F0F7FF",
                  borderRadius: 16,
                  padding: 20,
                  marginBottom: 12,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 14,
                    color: "#6EC6FF",
                    marginBottom: 8,
                  }}
                >
                  If You Start Now
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 28,
                    color: "#1A1A2E",
                    marginBottom: 8,
                  }}
                >
                  {formatCurrency(results.now.fv)}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 13,
                    color: "#8A94A6",
                  }}
                >
                  Total Contributed: {formatCurrency(results.now.contributed)}
                </Text>
              </View>

              {/* Start Later Card */}
              <View
                style={{
                  backgroundColor: "#FFF4E6",
                  borderRadius: 16,
                  padding: 20,
                  marginBottom: 12,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 14,
                    color: "#FF9800",
                    marginBottom: 8,
                  }}
                >
                  If You Start Later
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 28,
                    color: "#1A1A2E",
                    marginBottom: 8,
                  }}
                >
                  {formatCurrency(results.later.fv)}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 13,
                    color: "#8A94A6",
                  }}
                >
                  Total Contributed: {formatCurrency(results.later.contributed)}
                </Text>
              </View>

              {/* Difference Card */}
              <View
                style={{
                  backgroundColor: "#F8FAFC",
                  borderRadius: 16,
                  padding: 20,
                  borderWidth: 2,
                  borderColor: "#6EC6FF",
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 14,
                    color: "#1A1A2E",
                    marginBottom: 8,
                  }}
                >
                  Cost of Waiting
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_700Bold",
                    fontSize: 28,
                    color: "#FF5252",
                    marginBottom: 4,
                  }}
                >
                  {formatCurrency(results.difference)}
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 13,
                    color: "#8A94A6",
                  }}
                >
                  Potential loss from delaying
                </Text>
              </View>
            </View>
          )}

          {/* Disclaimer */}
          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 12,
              color: "#B0BEC5",
              textAlign: "center",
              marginTop: 24,
              lineHeight: 18,
            }}
          >
            Estimates only. Returns are not guaranteed.
          </Text>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

// Reusable Input Field Component
function InputField({ label, value, onChangeText, placeholder, keyboardType }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          fontFamily: "Inter_600SemiBold",
          fontSize: 14,
          color: "#1A1A2E",
          marginBottom: 8,
        }}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        style={{
          backgroundColor: "#F8FAFC",
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 14,
          fontFamily: "Inter_500Medium",
          fontSize: 16,
          color: "#1A1A2E",
          borderWidth: 1,
          borderColor: "#E2E8F0",
        }}
        placeholderTextColor="#B0BEC5"
      />
    </View>
  );
}

// Reusable Results Panel Component
function ResultsPanel({ finalValue, contributed, growth, customTitle }) {
  return (
    <View
      style={{
        backgroundColor: "#F0F7FF",
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#6EC6FF",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <Text
        style={{
          fontFamily: "Inter_600SemiBold",
          fontSize: 16,
          color: "#1A1A2E",
          marginBottom: 16,
        }}
      >
        Results
      </Text>

      {/* Final Value */}
      <View style={{ marginBottom: 12 }}>
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 13,
            color: "#8A94A6",
            marginBottom: 4,
          }}
        >
          {customTitle || "Final Value"}
        </Text>
        <Text
          style={{
            fontFamily: "Inter_700Bold",
            fontSize: 36,
            color: "#1A1A2E",
          }}
        >
          {formatCurrency(finalValue)}
        </Text>
      </View>

      {/* Divider */}
      <View
        style={{
          height: 1,
          backgroundColor: "#D1E7F8",
          marginVertical: 12,
        }}
      />

      {/* Total Contributed */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 14,
            color: "#8A94A6",
          }}
        >
          Total Contributed
        </Text>
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 14,
            color: "#1A1A2E",
          }}
        >
          {formatCurrency(contributed)}
        </Text>
      </View>

      {/* Thin Divider */}
      <View
        style={{
          height: 1,
          backgroundColor: "#E8F3FC",
          marginVertical: 6,
        }}
      />

      {/* Total Growth */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 14,
            color: "#8A94A6",
          }}
        >
          Total Growth
        </Text>
        <Text
          style={{
            fontFamily: "Inter_600SemiBold",
            fontSize: 14,
            color: "#2E7BC6",
          }}
        >
          {formatCurrency(growth)}
        </Text>
      </View>
    </View>
  );
}
