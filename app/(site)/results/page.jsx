import { Heading } from "@/components/Heading";
import { getCopy } from "@/lib/content";
import Link from "next/link";
import { AdSpend } from "@/components/AdSpend";
import { AllStories } from "@/components/Story";
import { Explore } from "@/components/Explore";
import { Phone } from "@/components/Phone";
import { Portfolio } from "@/components/Portfolio";
import { Arrange } from "@/components/Arrange";
import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/metadata";
export const generateMetadata = () => pageMeta("/results");
export default async function ResultsPage() {
  const t = await getCopy("results");
  const { cases } = await getCopy("portfolio");
  return (
    <Arrange page="results">
      <section key="numbers" className="band night" id="results">
        <div className="wrap">
          <Heading level={1} at="results.realClientsRealNumbers">
            {t.realClientsRealNumbers}
          </Heading>
          <p className="lead">{t.everyNumberComesStraight}</p>
          <Portfolio list={cases} level="h2" />
          <p className="small st-end">{t.clientsPrivate}</p>
        </div>
      </section>
      <AllStories key="stories" at="results.ownersTellItBetterThan" title={t.ownersTellItBetterThan} />
      <section key="count" className="band lilac">
        <div className="wrap">
          <Heading level={2} at="results.howWeCountAResult">
            {t.howWeCountAResult}
          </Heading>
          <p className="lead">{t.anyoneCanShowYouA}</p>
          <div className="why">
            <div>
              <Heading level={3} at="results.aLeadIsAReal">
                {t.aLeadIsAReal}
              </Heading>
              <p>{t.someoneInYourAreaWho}</p>
            </div>
            <div>
              <Heading level={3} at="results.callTrackingDoesTheCounting">
                {t.callTrackingDoesTheCounting}
              </Heading>
              <p>{t.notUsAndNotA}</p>
            </div>
            <div>
              <Heading level={3} at="results.noProofNoStory">
                {t.noProofNoStory}
              </Heading>
              <p>{t.everyClientResultHereNeeds}</p>
            </div>
          </div>
        </div>
      </section>
      <section key="quiz" className="band">
        <div className="wrap">
          <Heading level={2} at="results.doesItCountYouDecide">
            {t.doesItCountYouDecide}
          </Heading>
          <p className="lead">{t.theSameRulesAreIn}</p>
          <div className="ledger">
            <div className="yes1">
              <b>{t.counts}</b>
              <p>
                <strong>{t.aHomeownerInYourArea}</strong>
                <br />
                {t.thisIsExactlyWhatWe}
              </p>
            </div>
            <div className="yes1">
              <b>{t.counts}</b>
              <p>
                <strong>{t.theSameCallComesIn}</strong>
                <br />
                {t.theCustomerStillFoundYou}
              </p>
            </div>
            <div className="yes1">
              <b>{t.counts}</b>
              <p>
                <strong>{t.someoneFillsInYourForm}</strong>
                <br />
                {t.aFormCountsTheSame}
              </p>
            </div>
            <div className="no1">
              <b>{t.doesntCount}</b>
              <p>
                <strong>{t.theSamePersonCallsAgain}</strong>
                <br />
                {t.onePersonIsOneLead}
              </p>
            </div>
            <div className="no1">
              <b>{t.doesntCount}</b>
              <p>
                <strong>{t.someoneIsLookingForA}</strong>
                <br />
                {t.theyreNotACustomer}
              </p>
            </div>
            <div className="no1">
              <b>{t.doesntCount}</b>
              <p>
                <strong>{t.aCallFromOutsideYour}</strong>
                <br />
                {t.youCantServeThem}
              </p>
            </div>
            <div className="no1">
              <b>{t.doesntCount}</b>
              <p>
                <strong>{t.aSalesCallOrA}</strong>
                <br />
                {t.spamNeverCountsEvenIf}
              </p>
            </div>
          </div>
        </div>
      </section>
      <AdSpend key="spend" />
      <section key="report" className="band">
        <div className="wrap split mid">
          <Phone id="report" />
          <div>
            <Heading level={2} at="results.whatYoullSeeEveryMonth">
              {t.whatYoullSeeEveryMonth}
            </Heading>
            <p className="lead">{t.oneReportYouCanRead}</p>
            <ul className="rows">
              <li>
                <strong>{t.leads}</strong>
                <br />
                {t.howManyCameInAnd}
              </li>
              <li>
                <strong>{t.calls}</strong>
                <br />
                {t.howManyYouAnsweredAnd}
              </li>
              <li>
                <strong>{t.spend}</strong>
                <br />
                {t.whatWentToGoogleAnd}
              </li>
              <li>
                <strong>{t.nextSteps}</strong>
                <br />
                {t.whatWereChangingAndWhy}
              </li>
            </ul>
            <p className="mt-s">
              <Explore to="/plans" />
            </p>
          </div>
        </div>
      </section>
      <section key="next" className="band ice">
        <div className="wrap">
          <Heading level={2} at="results.wantToBeNext">
            {t.wantToBeNext}
          </Heading>
          <p className="mt-s" style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link href="/contact" className="btn">
              {t.bookACall}
            </Link>
            <Link href="/plans" className="btn line">
              {t.explorePlans}
            </Link>
          </p>
        </div>
      </section>
      <PageSchema path="/results" />
    </Arrange>
  );
}
