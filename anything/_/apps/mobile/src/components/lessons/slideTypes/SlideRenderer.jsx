import { View } from "react-native";
import { ComparisonSlide } from "../ComparisonSlide";
import { FrameworkSlide } from "./FrameworkSlide";
import { StandardSlide } from "./StandardSlide";
import { CoffeeMathIllustration } from "../illustrations/CoffeeMathIllustration";
import { TimelineSplitIllustration } from "../illustrations/TimelineSplitIllustration";
import { FlowStepsIllustration } from "../illustrations/FlowStepsIllustration";
import { DotGridIllustration } from "../illustrations/DotGridIllustration";
import { CompoundingIllustration } from "../illustrations/CompoundingIllustration";
import { ZigZagIllustration } from "../illustrations/ZigZagIllustration";
import { CorrectionsTimeline } from "../illustrations/CorrectionsTimeline";
import { ApplicationSteps } from "../illustrations/ApplicationSteps";
import { MarketDataIllustration } from "../illustrations/MarketDataIllustration";
import { APRMathIllustration } from "../illustrations/APRMathIllustration";
import { PaymentBreakdownIllustration } from "../illustrations/PaymentBreakdownIllustration";
import { ToolOrTrapIllustration } from "../illustrations/ToolOrTrapIllustration";
import { CreditModalSlide } from "../illustrations/CreditModalSlide";
import { SelfCheckIllustration } from "../illustrations/SelfCheckIllustration";
import { HeroImageSlide } from "../illustrations/HeroImageSlide";
import { StabilityStackIllustration } from "../illustrations/StabilityStackIllustration";
import { GlossarySlide } from "../illustrations/GlossarySlide";
import { ContentLines } from "../shared/ContentLines";
import { BulletList } from "../shared/BulletList";
import { InsightPanel } from "../shared/InsightPanel";

export function SlideRenderer({ slide, isVisible }) {
  const slideType = slide.type || "standard";

  if (slideType === "comparison") {
    return (
      <View>
        <ComparisonSlide slide={slide} isVisible={isVisible} />
      </View>
    );
  }

  if (slideType === "framework") {
    return <FrameworkSlide slide={slide} />;
  }

  if (slideType === "coffeemath") {
    return (
      <View>
        <CoffeeMathIllustration mathLines={slide.mathLines} />
        <ContentLines lines={slide.lines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "timeline") {
    return (
      <View>
        <TimelineSplitIllustration
          left={slide.timelineLeft}
          right={slide.timelineRight}
        />
        <ContentLines lines={slide.lines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "flowsteps") {
    return (
      <View>
        <FlowStepsIllustration steps={slide.steps} />
        <ContentLines lines={slide.lines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "dotgrid") {
    return (
      <View>
        <DotGridIllustration companies={slide.companies} />
        <ContentLines lines={slide.lines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "compounding") {
    return (
      <View>
        <CompoundingIllustration slide={slide} />
        <ContentLines lines={slide.lines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "zigzag") {
    return (
      <View>
        <ZigZagIllustration />
        <ContentLines lines={slide.lines} />
        <BulletList items={slide.bullets} />
        <ContentLines lines={slide.closingLines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "corrections") {
    return (
      <View>
        <CorrectionsTimeline events={slide.events} />
        <ContentLines lines={slide.lines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "application") {
    return (
      <View>
        <ApplicationSteps
          examples={slide.examples}
          platforms={slide.platforms}
          disclaimer={slide.disclaimer}
        />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "marketdata") {
    return (
      <View>
        <MarketDataIllustration
          tickers={slide.tickers}
          barComparison={slide.barComparison}
          footnote={slide.footnote}
        />
        <ContentLines lines={slide.lines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "aprmath") {
    return (
      <View>
        <ContentLines lines={slide.lines} />
        <APRMathIllustration
          mathExample={slide.mathExample}
          flowSteps={slide.flowSteps}
        />
        {slide.closingLine && (
          <View style={{ marginBottom: 14 }}>
            <ContentLines lines={[slide.closingLine]} />
          </View>
        )}
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "paymentbreakdown") {
    return (
      <View>
        <PaymentBreakdownIllustration mathExample={slide.mathExample} />
        <ContentLines lines={slide.lines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "toolortrap") {
    return (
      <View>
        <ToolOrTrapIllustration
          badUse={slide.badUse}
          goodUse={slide.goodUse}
          example={slide.example}
        />
        {slide.closingLine && (
          <View style={{ marginTop: 8 }}>
            <ContentLines lines={[slide.closingLine]} />
          </View>
        )}
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "creditmodal") {
    return (
      <View>
        <CreditModalSlide
          bullets={slide.bullets}
          modalTitle={slide.modalTitle}
          modalItems={slide.modalItems}
          modalFooter={slide.modalFooter}
        />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "selfcheck") {
    return (
      <View>
        <ContentLines lines={slide.lines} />
        <SelfCheckIllustration checkItems={slide.checkItems} />
        <ContentLines lines={slide.closingLines} />
        <InsightPanel text={slide.insight} />
      </View>
    );
  }

  if (slideType === "heroimage") {
    return <HeroImageSlide slide={slide} />;
  }

  if (slideType === "stabilitystack") {
    return <StabilityStackIllustration slide={slide} />;
  }

  if (slideType === "glossaryslide") {
    return <GlossarySlide slide={slide} />;
  }

  return <StandardSlide slide={slide} />;
}
