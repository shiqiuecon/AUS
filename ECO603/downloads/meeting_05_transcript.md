# 05. Multiple regression: statistical inference

Report a meaningful effect size with an interval and a justified test.

## Full class

### 01. Is the staffing relationship large enough to matter?

> **Week 4**  Imagine drawing the 420 districts again. The staffing slope would change from sample to sample.  
> **Next**  Which staffing slope are we testing in the model with language share alone?  

Last week we asked how far the slope might move across samples. Now the ministry needs a decision. At fixed language share, would two fewer students per teacher deliver a four-point gain?

Suppose a ministry would consider a staffing change worthwhile only if it improved learning by a meaningful amount relative to its cost. A fitted coefficient alone cannot say how accurately the sample measures that amount. Another comparable sample could give a different estimate. Statistical inference uses the sample and stated assumptions to quantify that uncertainty and assess claims about a population quantity.

We continue with the same staffing contrast and outcome units, then build a standard error, an interval and a test in that order of reasoning. An interval helps describe which magnitudes remain compatible with the estimated uncertainty. A test evaluates a specific proposed coefficient under a reference model. The decision also needs a credible causal comparison and a practical benefit threshold. Neither is supplied by the software's uncertainty columns.

Imagine that extra teachers must raise average scores by at least 4 points to justify the cost. Which gains are consistent with the data?

Inference adds an uncertainty argument to the fitted estimate.

### 02. Recall which coefficient the model estimates

> **Previous**  The ministry needs a credible comparison and a measure of uncertainty.  
> **Next**  Which slope would imply a four-point gain from two fewer students per teacher?  

Return to the model with language share alone as a control. The model with income answers a different comparison.

The adjusted staffing slope is -1.101 points per additional student per teacher. It describes a linear comparison at fixed English-learner share. A reduction of two in the ratio changes the fitted score by minus two times this coefficient.

Before calculating a test, state the exact target. Testing whether the population slope is zero differs from testing whether it equals minus one point per student per teacher. A policy decision might also concern a two-student change rather than a one-unit slope. Inference becomes easier to interpret when the comparison is specified before the output is examined.

The adjusted staffing slope is -1.101 points per additional student per teacher.

Before calculating a test, state the exact target.

**Practice:** At fixed language share, what gain does the line predict for two fewer students per teacher?

**Explanation:** Multiply −1.101 by −2 to get about 2.20 points. The estimate alone falls short of 4. We still need to assess uncertainty.

### 03. Translate the policy threshold into slope units

> **Previous**  At fixed language share, one more student per teacher predicts 1.10 fewer points.  
> **Next**  If the true slope were zero, how often might we see a result this far away?  

For this example the ministry needs a gain of at least four points from two fewer students per teacher. Call the fitted staffing slope \(b\).

Write the fitted gain as \(-2b\).

Solve \(-2b\ge4\). What happens to the inequality sign?

**Solution**

Dividing by a negative number reverses the sign. The threshold is \(b\le-2\). Testing zero answers a different question.

### 04. Unusual compared with what?

> **Previous**  A four-point gain requires a slope of −2 or below in this comparison.  
> **Next**  How unusual is the estimated slope if the population slope is zero?  

Imagine a population in which the staffing slope really is zero. Our samples still give different slopes.

What if the true staffing slope were zero? We could still get a negative estimate in our sample. Suppose we repeat the study a thousand times in an imaginary population where the slope is zero. In each study, count how many standard errors separate the estimated slope from zero. In eight of these studies the estimate is at least two point five four standard errors above zero. In seven it is at least that far below. If either direction matters, how many results should we count? What did we assume about the true slope to get that number?

In an illustration, repeat the study 1,000 times under that claim. On each run measure how many standard errors the estimate is above or below zero.

Eight results are at least 2.54 standard errors above zero and seven are at least 2.54 below. Count both directions if either would surprise us.

**Practice:** What fraction is at least that far from zero? Is it the chance the zero claim is true?

**Explanation:** The fraction is \(15/1000=0.015\). This simulated frequency assumes the claim is true. It cannot tell us the probability that the claim itself is true.

### 05. State a null before calculating a p-value

> **Previous**  To judge the observed distance, compare it with distances we could see if the claim held.  
> **Next**  How can a negative slope estimate produce a positive test statistic?  

We need a scale for the distance from zero. A robust standard error allows the error variance to differ across independent districts. Its use here relies on a large sample.

A null hypothesis is a precise claim about the population. Here it says the staffing slope is zero. The alternative says it differs from zero, either above or below. To measure the distance from the null, subtract zero from the estimate and divide by its standard error. The result is the t statistic. With a slope near minus 1.101 and a standard error near 0.433, the statistic is about minus 2.54.

Imagine repeating the study under the null and the assumptions that justify the test. For this two-sided test, the p-value is the reference probability of a statistic at least 2.54 units away from zero in either direction. We use it to judge how unusual the data would be under that claim. The calculation assumes the null in order to measure that probability.

The null hypothesis \(H_0\) is the claim we test, \(\beta_1=0\). The alternative \(H_1\) allows a departure either way, \(\beta_1\ne0\).

The test statistic \(t\) is the signed distance in standard errors. Here we use a robust standard error. \(t=\dfrac{\widehat\beta_1-0}{SE(\widehat\beta_1)}\approx\dfrac{-1.101}{0.433}\approx-2.54\).

The two-sided p-value is the probability, under the null and reference assumptions, of a statistic at least this far from zero in either direction.

### 06. Which result would count against the claim?

> **Previous**  A two-sided p-value counts departures at least as large in either direction.  
> **Next**  Which error assumptions justify an exact test in a small sample?  

Use new numbers. Suppose the proposed slope is \(-2\), the estimate is \(-1.4\) and its standard error is 0.3.

Compute the distance in original units first.

Express that distance in standard errors. Which direction is the departure?

**Solution**

The estimate is 0.6 above the null, giving \(t=0.6/0.3=2\). A positive statistic is possible even when the fitted slope is negative.

### 07. Normal-error exact inference and robust approximations differ

> **Previous**  The sign depends on whether the estimate is above or below the proposed value.  
> **Next**  What changes when we estimate the error variance from the same sample?  

A distance of 2.54 standard errors means little until we know how often distances that large arise under the null. Which curve should we use?

Think back to the graph with one slope per sample. Now suppose the null is true. For each sample, measure the distance from the null in standard errors.

The resulting distribution of test statistics is our reference distribution. Its tails tell us how often a large distance occurs under the null.

For an exact result, fix the inputs. Assume the linear mean is correct, the slopes are separately determined, and the errors are independent and normal with the same variance. Estimating that common variance adds uncertainty. The conventional statistic follows a Student t distribution, with more probability in the tails than the standard normal.

What if larger districts have less variable errors? Unequal error variances are called heteroskedasticity. A robust standard error allows that difference. The usual justification is now an approximation for large samples. Shared shocks across districts would require another adjustment.

The reference distribution describes the test statistic across repetitions under the null hypothesis. The reference depends on the assumptions and the standard error.

For a correctly specified linear mean with distinct input variation, assume independent normal errors of mean zero and common variance given the inputs. The conventional statistic then follows a Student \(t\) distribution exactly.

Different conditional error variances are called heteroskedasticity. With independent observations and suitable moments, a robust statistic can use a large-sample normal approximation.

**Practice:** Must the staffing ratio itself have a bell-shaped distribution for the exact result?

**Explanation:** No. We condition on the input values. The normality assumption concerns the errors at those values.

### 08. Which assumption supplies the reference curve?

> **Previous**  The classical exact test assumes independent normal errors with common variance.  
> **Next**  How do we choose the cutoff for a two-sided test?  

For the classical model condition on the regressors. Assume independent normal errors with mean zero and a common variance.

If the true error variance were known, standardizing the normal slope would use a normal reference.

What changes when we estimate that variance from the same sample?

**Solution**

With a full set of independent columns, the residual variance estimate adds uncertainty. The exact statistic follows a Student t distribution with observations minus fitted coefficients as degrees of freedom.

### 09. State the reference distribution before choosing a critical value

> **Previous**  Estimating the variance leads to a Student t reference in the normal model.  
> **Next**  Can a statistic of 2 lead to different decisions under different references?  

For one coefficient \(\beta_j\), let \(b_j^0\) be the value stated in the null. We use the exact model from the preceding example. Where should the rejection region begin?

Suppose the ministry wants a rule that would reject a true null in five percent of repeated studies. How do we turn that goal into a cutoff?

Start with the signed distance. Subtract the proposed coefficient from the estimate and divide by the conventional standard error. Under the exact assumptions we just gave, the reference is a Student t distribution.

Count the fitted coefficients as we did last week. With an intercept and two slopes we use three, leaving four hundred seventeen degrees of freedom.

For a two sided test split the five percent equally between the tails. The positive cutoff is the critical value. Reject if the distance exceeds that cutoff in either direction.

Now vary the proposed coefficient while keeping the same data. Collect every value that passes this test. The result is the matching confidence interval. What determines its width?

Subtract the proposed value and divide by the conventional standard error. Under the null, \(T=(\widehat\beta_j-b_j^0)/SE_j\sim t_{n-p}\). The symbol \(\sim\) means “has the distribution.”

Count the \(p\) fitted coefficients, including the intercept. With \(n=420\) districts and two slopes, \(n-p=417\) residual degrees of freedom.

For a two-sided 5% test, the critical value \(c\) leaves 2.5% in each tail. Reject if \(\lvert T\rvert>c\).

The proposed values that survive the test form the matching 95% confidence interval \(\widehat\beta_j\pm cSE_j\).

**Practice:** Hold the estimate and cutoff fixed. If the standard error doubles, what happens to the interval?

**Explanation:** The margin on each side doubles. The interval is twice as wide and has the same center.

### 10. Why does the reference distribution matter?

> **Previous**  A symmetric two-sided 5 percent test places 2.5 percent in each tail.  
> **Next**  How do we turn one tail area into a two-sided p-value?  

Take a two-sided test at five percent with a test statistic of 2.

The critical value is about 2.228 with 10 degrees of freedom and 1.960 for the standard normal reference.

Compare the decisions. Which reference may we choose after seeing the result?

Reference | Critical value | Statistic | Decision
--- | --- | --- | ---
Student t with 10 degrees of freedom | 2.228 | 2 | ?
Normal | 1.960 | 2 | ?

**Solution**

Reference | Critical value | Statistic | Decision
--- | --- | --- | ---
Student t with 10 degrees of freedom | 2.228 | 2 | Do not reject
Normal | 1.960 | 2 | Reject

The t test with 10 degrees of freedom does not reject. The normal test rejects. Choose the reference from the assumptions and sampling design before looking at the outcome.

### 11. Where does the second tail enter?

> **Previous**  The test cutoff depends on the reference distribution the assumptions justify.  
> **Next**  How do we build and interpret a 95 percent confidence interval?  

Under a symmetric continuous null distribution, suppose the area above the observed positive statistic is 0.035.

The matching area below its negative is also 0.035.

Calculate the two-sided p-value. What probability does it describe?

**Solution**

It is \(0.035+0.035=0.07\). Under the null and the assumed model, seven percent of repeated statistics would be at least this far from zero in either direction.

### 12. Build a confidence interval step by step

> **Previous**  For a symmetric continuous reference we add the two matching tail areas.  
> **Next**  Can an interval exclude zero and still include gains below a policy target?  

For a new estimate of 0.30 and a standard error of 0.12, allow a margin of \(1.96(0.12)=0.2352\) on either side.

Start at the estimate, 0.30 in this constructed example. The standard error is 0.12. If the large-sample normal approximation is appropriate, multiply 0.12 by 1.96. The resulting margin is 0.2352. Subtract it from 0.30 to get 0.0648, then add it to get 0.5352.

Think of drawing another comparable sample. Its estimate and its standard error can change, so its interval can change too. A 95 percent confidence procedure aims to produce intervals that cover the same fixed population coefficient about 95 percent of the time. Read the endpoints as magnitudes to discuss under the stated model and uncertainty calculation. If the comparison is biased, changing the interval width does not correct that comparison.

Approximate 95% interval with a justified normal reference: \(\widehat\beta\pm1.96\operatorname{SE}(\widehat\beta)\).

This gives \([0.0648,0.5352]\). Across repeated samples, a valid 95% procedure covers the fixed population coefficient about 95% of the time.

### 13. A precise gain can still miss a policy target

> **Previous**  Coverage measures how often repeated intervals contain the fixed target.  
> **Next**  How do we test zero for an estimate of 0.30 with a standard error of 0.12?  

Suppose the minimum worthwhile gain is two points. Use a two-sided 95 percent interval.

Suppose our estimate is a gain of three points and the interval runs from one to five.

Zero lies outside, so we can reject no gain at the corresponding level.

But a gain of only one point is still compatible with the data, which matters if the policy needs two.

The estimate is 3 and the interval is \([1,5]\).

The interval excludes zero.

It includes gains below 2. The lower endpoint matters for this decision.

### 14. Confidence interval

> **Previous**  A positive gain may still fall short of the minimum worthwhile improvement.  
> **Next**  What do the two endpoints tell us about a zero coefficient?  

Mark zero on a number line. How far is the estimate from zero in standard errors?

An estimate is 0.30 with robust SE 0.12. Use the large-sample 1.96 rule to form a 95% interval.

First calculate the estimate plus and minus 1.96 standard errors. For a zero null and a two-sided five-percent normal-reference test, check whether zero lies inside that same interval.

**Practice:** An estimate is 0.30 with a robust standard error of 0.12. Use the large-sample 1.96 rule to form a 95 percent interval and test whether the population coefficient is zero.

### 15. Confidence interval: explanation

> **Previous**  The interval and the test use the same estimate, standard error and cutoff.  
> **Next**  How does a directional question change which tail counts?  

Compare zero with the two endpoints. How large could the effect be?

\(0.30\pm1.96\times0.12\) gives [0.0648,0.5352]. The t ratio is 2.5, so reject zero at approximately 5% under the relevant large-sample assumptions. This says nothing by itself about the economic importance or causal validity of the estimate.

Distance from zero
\(0.30/0.12=2.5\)

Approximate 95% interval
\([0.30-1.96(0.12),\ 0.30+1.96(0.12)]\)

Endpoints
\([0.0648,\ 0.5352]\)

Under the large-sample assumptions, reject zero at 5%. The decision still depends on what these units mean.

### 16. One-sided alternatives must express a prior scientific question

> **Previous**  The interval excludes zero, but the practical importance depends on units.  
> **Next**  What if the estimate points the opposite way from the planned alternative?  

If only a gain above an announced target would justify expansion, specify that direction before seeing the data. The upper tail contains values above the observed statistic.

A two-sided alternative asks whether a coefficient differs from a stated value in either direction. A one-sided alternative asks whether it is greater, or whether it is smaller. For a greater-than alternative, a large positive test statistic is evidence against the null. A large negative statistic is not evidence in the proposed direction.

Specify that direction before observing the estimated sign. The p-value is the appropriate reference-distribution tail probability under the null, not the probability that the null is true. Under a symmetric continuous reference, a correctly directed one-sided p-value is half the two-sided value. A statistic in the opposite direction has a large one-sided p-value. The economic meaning of the tested value and the model's assumptions remain part of the result.

Two-sided alternative
\(H_1\colon\beta_j\ne b_j^0\)

Upper-sided alternative
\(H_1\colon\beta_j>b_j^0\)

Upper-tail p-value
\(\Pr(T\ge t_{\mathrm{obs}}\mid H_0)\)

Choose the direction before inspecting the estimate.

### 17. What would a wrong-direction result mean?

> **Previous**  The research question should determine the direction before we see the estimate.  
> **Next**  Are the staffing data compatible with a slope of minus one?  

Before looking at data, the team specifies an alternative of a positive gain. The estimate turns out to be strongly negative.

Which tail contains evidence for the stated alternative?

Would switching tails now preserve the intended error probability?

**Solution**

The right tail supports the original alternative. Switching after seeing the sign gives two chances to reject. Report the unexpected sign and distinguish any new analysis.

### 18. Test a substantively meaningful value

> **Previous**  Switching tails after seeing the sign gives us another chance to reject.  
> **Next**  How should we judge whether a statistically significant gain matters?  

Test a slope of \(-1\) with a robust standard error. Stata reports an \(F\) statistic, a measure of distance that combines restrictions. For one restriction it squares the signed statistic, \(F=t^2\). Stata uses 1 and 417 degrees of freedom here.

Suppose a one-point change in score per additional student per teacher is a useful policy benchmark. Now test a slope of minus one. The estimate is much closer to minus one than it is to zero.

Read the restriction at the top of the Stata output. The test uses the distance from minus one and the uncertainty in the fitted slope. With one restriction, Stata squares our t statistic to obtain F. The p value is about 0.82, so the data give little evidence against minus one. An estimate can give strong evidence against zero while remaining compatible with this benchmark. Report the proposed value alongside the result so the reader knows what question the test answers.

```text
. test str=-1

 ( 1)  str = -1

       F(  1,   417) =    0.05
            Prob > F =    0.8151
```

### 19. A rejection is not an effect-size statement

> **Previous**  The estimate can be far from zero and still be close to minus one.  
> **Next**  Could an interval containing zero also allow a large gain?  

Statistical significance and practical value answer different questions.

A statistically significant result passes a chosen testing threshold. A practically important result is large enough, in its application, to matter for a decision. A tiny effect can be estimated very precisely in a large sample. A meaningful effect can remain uncertain in a noisy sample.

For a staffing decision, translate the slope into a feasible ratio change and compare the implied learning difference with costs and relevant alternatives. A point estimate is the single numerical coefficient reported from the sample. Report its interval as well. The policy reader should be able to see both the range of values consistent with the model and the scale of the decision being considered.

A statistically significant result passes a chosen testing threshold.

For a staffing decision, translate the slope into a feasible ratio change and compare the implied learning difference with costs and relevant alternatives.

### 20. A confidence interval can contain an important effect

> **Previous**  A decision also needs a realistic change in staffing and a cost comparison.  
> **Next**  If we remove two students per teacher, how should the uncertainty change?  

Suppose the interval for a score gain is \([-1,6]\) and 4 points would justify hiring. Which possibilities are still open?

If an interval includes zero and also includes effects large enough to matter, the evidence may be too imprecise for the decision. It is inaccurate to report that the study established no relationship. It is also inaccurate to select a large value from the interval and present it as the estimated effect.

Report the point estimate and interval, explain which practical values remain compatible with the model and discuss what data would improve precision. This distinguishes an uninformative result from evidence that any meaningful effect is small. Both conclusions can be useful, but they require different evidence.

If an interval includes zero and also includes effects large enough to matter, the evidence may be too imprecise for the decision.

Report the point estimate and interval, explain which practical values remain compatible with the model and discuss what data would improve precision.

### 21. Scale the comparison and its uncertainty

> **Previous**  An imprecise estimate can leave both zero and useful effects plausible.  
> **Next**  How does Stata measure uncertainty for a two-student reduction?  

If we remove two students per teacher, how should the uncertainty change?

A contrast is a comparison written in terms of model coefficients. Suppose the fitted score falls by two points per extra student. Reducing the ratio by two then predicts a gain of four points. What happens to uncertainty? A slope estimation error of half a point becomes a one point error in the gain. The sign reverses, but the spread doubles. What if that slope differs by group? We call that an interaction. A group comparison may then combine several coefficients.

A contrast combines coefficients to answer a specific comparison. A slope of \(-2\) predicts a gain of \((-2)(-2)=4\) points.

Multiplication by \(-2\) reverses the sign of an estimation error and doubles its magnitude.

An interaction lets the slope differ by group. A contrast may then involve several coefficients.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=05&mode=class&page=21&v=9f05888e8466).

**Practice:** If the slope’s standard error is 0.5 points per student per teacher, what is the standard error of the gain?

**Explanation:** \(|-2|\times 0.5=1\) score point. An interaction, where one slope depends on another variable, may require combining several coefficients.

### 22. Compute uncertainty for the policy contrast

> **Previous**  Multiplying an estimate by a constant multiplies its standard error by the absolute value of that constant.  
> **Next**  Why do we reverse the interval endpoints for a reduction in staffing ratio?  

The lincom command combines estimated coefficients. Here it multiplies the staffing slope by −2. Stata reports a t reference. We later compare the normal approximation using 1.96.

For a two-student reduction, the fitted change is minus two times the staffing slope. Its SE is twice the slope SE, because multiplying a random estimate by a constant multiplies its standard deviation by the constant's absolute value.

The lincom output supplies the contrast, SE and interval together. State that the result is in score points, with the included language composition held fixed. In interaction models, a contrast can combine several coefficients and its variance will also depend on their covariance. Using the model's covariance information avoids shortcuts such as adding standard errors.

\(\operatorname{SE}(-2\widehat\beta_1)=2\operatorname{SE}(\widehat\beta_1)\)

An interaction lets a slope depend on another variable. For that comparison, the uncertainty can involve more than one coefficient.

```text
. lincom -2*str

------------------------------------------------------------------------------
       score | Coefficient  Std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
         (1) |   2.202592   .8656943     2.54   0.011     .5009232     3.90426
------------------------------------------------------------------------------
```

### 23. Do the interval endpoints need to switch places?

> **Previous**  Multiplying the slope by −2 doubles its standard error.  
> **Next**  How do we measure uncertainty when staffing and language share both change?  

Suppose a slope interval runs from \(-2.4\) to \(-0.8\) score points per pupil per teacher.

The proposed ratio change is \(-2\). Multiply each endpoint by this change.

Write the interval for the fitted gain in increasing order.

Slope endpoint | Lower | Upper
--- | --- | ---
Score points per extra student per teacher | −2.4 | −0.8
Gain after multiplying by −2 | ? | ?

**Solution**

Slope endpoint | Lower | Upper
--- | --- | ---
Score points per extra student per teacher | −2.4 | −0.8
Gain after multiplying by −2 | 4.8 | 1.6

The two products are 4.8 and 1.6. The interval is \([1.6,4.8]\). Multiplying the slope by a fixed number scales its standard error by the absolute value.

### 24. A linear contrast uses cross-coefficient covariance

> **Previous**  Multiplying by a negative number reverses the order of the endpoints.  
> **Next**  How does negative covariance affect the uncertainty of a sum?  

Reduce staffing ratios by 2 and raise English learner share by 5 percentage points. The fitted change is −1.046 points with robust SE 0.883. How do the two slopes move together across samples?

A linear contrast is a weighted sum of coefficients. Keep the previous model with just staffing and language share. Reduce students per teacher by two and increase the English learner share by five percentage points. Multiply the slopes by minus two and five, then add. The fitted score falls by about one point zero five.

The two estimates can move together across samples. Their covariance measures that tendency. Multiply each estimated variance by its squared weight. Add twice the product of the weights times their covariance. Here twice the product is minus twenty.

The square root of the estimated variance gives a robust standard error of about zero point eight eight.

To test whether the contrast is zero, subtract zero from the estimated change and divide by the standard error. The test statistic is about minus one point one eight. We cannot reject a zero change at the five percent level.

The technical file uses a different model. It also holds income fixed and uses conventional standard errors. Check the regression before comparing results.

Multiply the staffing slope \(b_1\) by \(a=-2\) and the language slope \(b_2\) by \(c=5\). Their sum estimates the comparison \(\theta\), so \(\hat\theta=ab_1+cb_2\).

\(\operatorname{Var}(\widehat\theta)=a^2\operatorname{Var}(b_1)+c^2\operatorname{Var}(b_2)+2ac\operatorname{Cov}(b_1,b_2)\).

Test \(\theta=\theta_0\) with \((\widehat\theta-\theta_0)/SE(\widehat\theta)\). For zero, \(t\approx-1.18\). Adding income and using conventional standard errors gives −2.304 (SE 0.590).

**Practice:** In this comparison the weights have opposite signs. If the covariance is positive, does it increase or decrease the variance of the contrast?

**Explanation:** It decreases it. The cross term is \(2(-2)(5)\operatorname{Cov}(b_1,b_2)=-20\operatorname{Cov}(b_1,b_2)\). A positive covariance partly offsets the two separate variance terms.

### 25. Why adding standard errors fails

> **Previous**  Uncertainty about a sum depends on how its estimates move together.  
> **Next**  What changes if we subtract the second estimate instead?  

For a new example, two estimated slopes have standard errors of 0.3 and 0.4. Their estimated covariance is \(-0.06\).

A policy raises both regressors by one unit. Its fitted change is the sum of the slopes.

Compute the variance of the sum before taking a square root.

**Solution**

The variance is \(0.09+0.16+2(-0.06)=0.13\). The standard error is about 0.361. Adding the two standard errors would give 0.7.

### 26. Use the same estimates for a different policy

> **Previous**  Negative covariance reduces the variance of a sum of two estimates.  
> **Next**  How should we report the staffing interval against a one-point target?  

Now increase the first regressor by one unit and reduce the second by one.

The fitted contrast is the first slope minus the second.

Does negative covariance still reduce uncertainty?

**Solution**

The variance becomes \(0.09+0.16-2(-0.06)=0.37\). The standard error is about 0.608. The sign of the policy weights changed.

### 27. Write an uncertainty statement for a policy reader

> **Previous**  Negative covariance increases the variance of the difference.  
> **Next**  What would a gain of one thousandth of a unit be worth in dirhams?  

Return to the district comparison at fixed language share. Two fewer students per teacher predict a 2.20-point gain. Stata’s robust 95 percent interval runs from 0.50 to 3.90 points.

A concise result sentence names the adjusted comparison, gives a feasible policy contrast and reports its uncertainty method. A second sentence explains the design limitation most relevant to causal interpretation. Neither should require the reader to decode a software table.

Consider a one-point target. The fitted gain is about 2.20 score points. The lower endpoint is about half a point. The upper endpoint is about 3.90. The interval excludes zero, yet it still includes gains below the target.

For example, describe a fitted two-student ratio difference at fixed language composition and give its robust interval in score points. Then explain that staffing may still respond to unmeasured learning needs. This keeps inference and identification connected to the same application while showing clearly which argument supports each claim.

A concise result sentence names the adjusted comparison, gives a feasible policy contrast and reports its uncertainty method.

For example, describe a fitted two-student ratio difference at fixed language composition and give its robust interval in score points.

**Practice:** If one point just covers the cost, does the interval settle the hiring decision even if we trust the causal comparison?

**Explanation:** No. The interval includes gains above one point and gains below it.

### 28. Economic versus statistical size

> **Previous**  The interval excludes zero but includes gains below one point.  
> **Next**  Which net benefits remain plausible after we subtract the cost?  

Decide what one thousandth of an outcome unit would mean to someone affected by this policy.

A precisely estimated policy effect is 0.001 outcome units. Is a small p-value enough to recommend the policy?

Use the outcome units and the decision threshold. A small p-value and a worthwhile policy benefit are different claims.

**Practice:** A precisely estimated policy effect is 0.001 outcome units. Is a small p-value enough to recommend the policy?

Suppose one outcome unit is worth 10,000 dirhams per participant, cost is 8 dirhams and the 95% effect interval is [0.0005, 0.0015]. Assume causal identification and fixed values. Translate both endpoints into net benefits.

### 29. Economic versus statistical size: explanation

> **Previous**  The policy comparison requires a value per unit and a cost per participant.  
> **Next**  Can changing how we calculate uncertainty fix a training comparison?  

Each participant gains an estimated \(0.001(10{,}000)-8=2\) dirhams after cost. Can we rule out a loss?

What would a gain of one thousandth of a unit be worth? Check the units. At ten thousand dirhams per unit, the estimated benefit is ten dirhams per participant. Subtract eight for cost. That leaves two.

Now value the two ends of the interval. Five to fifteen dirhams of benefits become a loss of three to a gain of seven after costs. A loss is still plausible. First make sure the estimate has a causal interpretation before using it to recommend a policy.

How much is a gain of 0.001 units worth to the people affected?

Use the confidence interval to consider a range of benefits. Compare them with the cost.

With the stated valuation, net benefits range from −3 to 7 dirhams per participant.

Explain why the estimate could measure a causal effect before recommending the policy.

### 30. DAG practice: uncertainty is not adjustment

> **Previous**  The estimated net gain is two dirhams, but a loss is still plausible.  
> **Next**  Which path stays open after we account for prior education?  

Heteroskedasticity means the conditional error variance differs across groups. A robust standard error can allow that difference. What does holding prior education fixed change?

Select prior education as a control in the training diagram. Which alternative route remains? If the analyst changes conventional SEs to heteroskedasticity-robust SEs, does that close the route or change the training coefficient on an identical specification and sample?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=05&mode=class&page=30&v=9f05888e8466). Try an available control and trace which routes open or close.

**Practice:** Select prior education as a control in the training diagram. Which alternative route remains? If the analyst changes conventional SEs to heteroskedasticity-robust SEs, does that close the route or change the training coefficient on an identical specification and sample?

### 31. DAG practice: uncertainty is not adjustment: explanation

> **Previous**  The training diagram asks what else could affect both participation and pay.  
> **Next**  How often might ten tests find a small p-value just by chance?  

After we hold prior education fixed, the path through unmeasured motivation is still open.

The route through unmeasured motivation remains open after conditioning on education. The common-cause arrows are properties of the proposed causal story, not of the covariance formula. Switching the SE option does not block them.

On an unchanged model and sample, the OLS coefficient remains the same while the estimated covariance, intervals and tests can change. Robust inference addresses uncertainty under appropriate conditions. A credible causal comparison needs an additional argument about motivation or a design that addresses its role.

The route through unmeasured motivation remains open after conditioning on education. The common-cause arrows are properties of the proposed causal story, not of the covariance formula. Switching the SE option does not block them. On an unchanged model and sample, the OLS coefficient remains the same while the estimated covariance, intervals and tests can change. Robust inference addresses uncertainty under appropriate conditions. A credible causal comparison needs an additional argument about motivation or a design that addresses its role.

### 32. How often would a search produce a small p-value?

> **Previous**  Changing standard errors leaves the path through motivation open.  
> **Next**  How should we report a result selected from many model fits?  

Consider ten independent tests of true null hypotheses, each with a five percent rejection probability.

The chance of no rejection is \(0.95^{10}\).

Find the chance of at least one rejection. What would change for related specifications?

**Solution**

It is \(1-0.95^{10}\approx0.401\). Specifications on the same observations are usually dependent. The exact number requires their joint behavior.

### 33. Avoid repeated specification searches for a preferred p-value

> **Previous**  Here the chance of at least one false rejection in ten tests is about 40%.  
> **Next**  How can we test the language and income coefficients together?  

With ten independent tests of true nulls at 5%, the chance of at least one false rejection is \(1-0.95^{10}\), about 40%. What if only the smallest p-value is reported?

Suppose you try several control sets and report only the one that gives a p-value below five percent. Even if every test is calculated correctly on its own, the reported result was selected from several chances to find an unusually large statistic.

Start with the question and a reason for the main specification. If you explore other reasonable models, report what you changed and how the estimates and intervals moved. When you need a formal claim after many tests, use a testing plan that accounts for that search. This lets the reader distinguish a planned comparison from a result discovered while exploring.

If an analyst tries many outcomes, control sets and sample restrictions and reports only the most significant result, the reported p-value does not describe the whole search.

Keep a clear account of the main question and intended specification.

### 34. A joint hypothesis asks whether several restrictions hold together

> **Previous**  One reported p-value leaves out the other chances to find a small one.  
> **Next**  How does requiring two equal slopes differ from setting both to zero?  

Suppose language share and income might both matter. The unrestricted model includes both. The restricted model imposes the joint null by setting both slopes to zero. What remains?

Ask whether language share and district income both have zero coefficients once staffing is included. That is one joint null with two restrictions. The smaller, restricted equation leaves both controls out. The unrestricted equation includes them. Fit both on the same district observations.

In Stata, test el income tests those two zero coefficients together after the full regression. Read the two restrictions first. The displayed F statistic measures the joint departure from zero relative to the full model's estimated uncertainty. Its p-value rounds to zero at the displayed precision, meaning very strong evidence against this joint null under the reference assumptions.

Two separate p-values do not implement the same combined decision rule. This table uses the conventional common-variance model. To see where the statistic comes from, count the restrictions and measure how much fit we lose when we impose them. Later we will allow for unequal variances.

Example joint null: \(H_0:\beta_{el}=0,\ \beta_{income}=0\).

Estimate the restricted and unrestricted models on the same observations.

Prob > F is the upper-tail probability under the joint null. Stata rounds very small values to 0.0000. Use the reference justified by the error assumptions.

```text
. test el income

 ( 1)  el = 0
 ( 2)  income = 0

       F(  2,   416) =  465.94
            Prob > F =    0.0000
```

### 35. How many restrictions are there?

> **Previous**  Setting both slopes to zero imposes two restrictions on the district model.  
> **Next**  How does the joint test compare the two models on the same districts?  

For two population slopes in comparable units, compare the claim \(\beta_1=\beta_2\) with \(\beta_1=\beta_2=0\).

Write each claim as one or more equations with zero on the right.

Which claim allows both slopes to have the same positive value?

**Solution**

Equality alone imposes one restriction, \(\beta_1-\beta_2=0\). Both slopes could be positive. Setting each slope to zero imposes two independent restrictions.

### 36. Classical fit-loss F tests require matched models

> **Previous**  Equal slopes impose one restriction and allow a shared nonzero value.  
> **Next**  How much fit do we lose per restriction in the 105-row example?  

Compare the loss in fit per restriction with the larger model’s estimate of error variance. Both fits use 420 districts. R denotes the restricted model, U the unrestricted one, with \(q=2\) restrictions and \(p_U=4\) coefficients.

Stay with the same four hundred and twenty districts. The restricted model leaves out language share and income. The unrestricted model includes both. How much does the sum of squared residuals rise when we remove them?

Subtract the unrestricted sum from the restricted sum. Divide by the number of restrictions, q, which is two. For the denominator, divide the unrestricted sum by its residual degrees of freedom. We fitted four coefficients including the intercept, leaving four hundred and sixteen degrees of freedom.

Divide the two quantities. We recover the reported F statistic of about four hundred and sixty five point nine four. The exact classical reference assumes independent normal errors with zero mean and common variance given the inputs. If variances differ, use a robust joint test.

\(F=\dfrac{(SSR_R-SSR_U)/q}{SSR_U/(n-p_U)}\)

\(F=\dfrac{(144315.48-44540.73)/2}{44540.73/416}\approx465.94\)

Exact classical F reference with independent, conditionally normal errors of zero mean and common variance. For unequal variances use a robust joint test.

[Practice Q05.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=5&q=05.1)

**Practice:** In the school example in practice 05.1, why would separate tests of the two slopes answer a different question?

**Explanation:** The joint test asks whether both slopes are zero at once. It uses their joint uncertainty. Rejecting whenever either separate test rejects gives two chances to reject and ignores how the estimates move together.

### 37. Build the numerator of the joint test

> **Previous**  The classical test scales the loss per restriction by estimated error variance.  
> **Next**  Is that loss large relative to the unexplained variation?  

Try a new sample of 105 observations. On those same rows, the restricted model has a residual sum of squares of 240 and the larger model has 200 with five fitted coefficients.

Two independent restrictions were imposed.

What is the loss of fit per restriction? Why can it never be negative here?

Model | Residual sum of squares | Rows
--- | --- | ---
Restricted | 240 | 105
Unrestricted | 200 | 105
Fit loss | ? | —

**Solution**

Model | Residual sum of squares | Rows
--- | --- | ---
Restricted | 240 | 105
Unrestricted | 200 | 105
Fit loss | 40 | —

The loss is \((240-200)/2=20\). The larger model can reproduce every fit of the restricted one when the rows and outcome agree.

### 38. Scale the fit loss against noise

> **Previous**  Dropping two terms raises the squared loss by 20 per restriction.  
> **Next**  What if the larger model drops rows with missing values?  

The unrestricted fit has 100 residual degrees of freedom and residual sum of squares 200.

Use the classical model with normal, independent errors and a common conditional variance.

Divide the earlier loss of 20 by the residual variance estimate. Compare with the five percent critical value of about 3.09.

**Solution**

The denominator is \(200/100=2\), so \(F=10\). Reject the two restrictions jointly. This result does not identify which individual restriction fails.

### 39. Can we use the same comparison when rows change?

> **Previous**  Rejecting the joint claim leaves open which individual restriction fails.  
> **Next**  How does adding income change the fitted gain and its uncertainty?  

An added regressor is missing for 12 observations. The larger fit reports a smaller residual sum of squares.

Explain why dropping rows might improve that number even if the new variable adds no information.

Which regression must be run again before making the comparison?

**Solution**

Fit the restricted regression again on the unrestricted estimation sample. For unequal error variances use a suitable robust joint test on the matched data.

### 40. School staffing: reproduce and explain

> **Previous**  We must refit the restricted model on the same observations.  
> **Next**  How does the estimated gain compare across the three staffing models?  

Run lab_01.do. Compare fitted gains for a change from 22 to 20 students per teacher, first with staffing alone and then at fixed language share.

Open the school data and the full task below. Start with the two models in the lab. For each one, use a staffing change from twenty-two to twenty students per teacher and report the predicted score difference. State which variables are held fixed.

Add district income to the model with language share. Use the fitted slope to calculate the same two-student contrast with its robust standard error. In your ministry statement, report the magnitude in score points. Then name a difference between districts that could still affect a causal comparison.

[Practice Q05.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=5&q=05.2)

**Practice:** Add income. Recalculate the gain and its robust standard error. Report the comparisons and one possible source of confounding. Keep the commands, log and output.

### 41. School staffing: reproduce and explain: explanation

> **Previous**  All three staffing models use the same two-student reduction.  
> **Next**  What should we check before comparing two confidence intervals?  

Use the change in the coefficient and the change in its standard error to answer different questions.

On the same four hundred and twenty districts, reducing the ratio by two predicts a gain of four point five six points before adjustment and two point two zero after holding language share fixed. Adding income reduces the fitted gain to about zero point one four, with a robust standard error of zero point five eight.

Return to the model with language share alone. Suppose the gain were causal and hiring cost the equivalent of one score point. Would you recommend hiring? Consider the whole interval before you answer. Then name a reason why the causal assumption might fail.

Original two-student fitted gains: +4.56 and +2.20 points.

With income: gain \(0.137551\), robust SE \(0.580319\).

The smaller adjusted association does not establish a causal intervention effect.

[Change the hiring threshold](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=05&mode=class&page=41&v=9f05888e8466). Which gains would cover the cost?

[Practice Q05.3](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=5&q=05.3)

**Practice:** Use the language-only adjustment and the 1.96 rule. Suppose hiring costs one point. If the fitted gain were causal, could we exclude a net loss? Give a decision before using the slider.

**Explanation:** The approximate interval for the gain is 0.51 to 3.90 points. With a cost equivalent to one point, the lower end implies a loss.

### 42. Check the reference distribution and scale

> **Previous**  Adding income cuts the fitted gain from about 2.20 to 0.14 points.  
> **Next**  With language share as the only control, can we rule out a net loss?  

An interval is meaningful only for a defined quantity.

Before interpreting an interval, identify whether it concerns a coefficient, a fitted contrast, an average outcome or an individual prediction. These quantities have different uncertainty calculations. A confidence interval for an average fitted score is not an interval for every district's score.

Also check whether the displayed interval uses a normal approximation or a t reference and whether the covariance option matches the observations. Small rounding differences in endpoints can arise from the reference rule. The important interpretation still depends on the coefficient target, units, sampling conditions and design.

Before interpreting an interval, identify whether it concerns a coefficient, a fitted contrast, an average outcome or an individual prediction.

Also check whether the displayed interval uses a normal approximation or a t reference and whether the covariance option matches the observations.

### 43. Report magnitude and uncertainty together

> **Previous**  Check the quantity, units and reference distribution for each interval.  
> **Next**  How far is the estimated gain from that one-point threshold?  

Run lab_04.do using language share as the only control. Form the approximate 95 percent interval for the staffing slope with the 1.96 rule.

Run lab_04.do. Use the robust staffing coefficient and SE to construct the approximate 95% interval with the 1.96 rule. Then calculate the estimate and SE for a two-student reduction. Explain how a decision about practical benefits differs from a test of a zero coefficient.

Use the fitted two-student gain to assess a null gain of one score point, rather than zero. Calculate the corresponding test ratio and explain its economic meaning. Write and run your own commands, then save the code, execution log and an explanation in your own words. The independent practice file is a worked reference.

[Practice Q05.3](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=5&q=05.3)

**Practice:** Compute the gain and standard error for two fewer students per teacher. Test a gain of one point. If one point covers hiring costs, can you exclude a net loss? Save your commands, log, output and interpretation.

### 44. Report magnitude and uncertainty together: explanation

> **Previous**  A gain of one point would just cover the assumed hiring cost.  
> **Next**  What changes when exact small-sample assumptions are too strong?  

Suppose a one-point gain just covers the cost of extra teachers.

Suppose a gain of one score point would just cover the cost of hiring. Cutting the staffing ratio by two gives a fitted gain of about two point two points. Multiplying the slope by minus two multiplies its standard error by two.

Subtract the one point threshold and divide by the standard error. We get about one point three nine, inside the usual two sided cutoffs. The approximate interval runs from about half a point to three point nine points. Even if the effect were causal, we cannot rule out gains below cost. What evidence would justify treating this association as causal?

Two-student gain and robust standard error
\(\widehat g=2.202592\quad \mathrm{SE}(\widehat g)=0.865694\)

Test a gain of one point
\(t=\frac{2.202592-1}{0.865694}\approx1.39\)

The normal approximation gives \(2.202592\pm1.96(0.865694)\), about \([0.51,3.90]\). It includes gains smaller than the cost of 1 point.

[Change the hiring threshold](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=05&mode=class&page=44&v=9f05888e8466). Which gains would cover the cost?

### 45. From finite-sample inference to large-sample reasoning

> **Previous**  The interval includes gains below cost even if the comparison is causal.  
> **Week 6**  What happens as the sample grows if a cause is missing from the model?  

Does the estimate move toward the target as we add observations? Then can we use a bell curve to judge the uncertainty that remains?

A test begins with a stated population restriction and an uncertainty estimate that matches the sampling model. A confidence interval expresses the precision of the coefficient, while its units and a decision-sized contrast express economic magnitude.

Exact classical reference distributions required strong error assumptions. Next we study what larger samples can justify when those assumptions are relaxed, and why a larger dataset does not repair a systematically misleading comparison.

An exact test needs a specific error model. When that model is too restrictive, what could a larger sample justify?

## Appendix

Further examples, practice and technical derivations for study after class.

### 46. More observations help only under the relevant conditions

> **In class**  Large samples can justify approximate tests under suitable sampling conditions.  
> **Next**  When should we improve the design instead of collecting more observations?  

For independent observations under stable conditions, the standard error often falls with the square root of sample size.

With independent, suitably informative observations and stable variance, sampling uncertainty often decreases at a square-root rate as sample size grows. Roughly quadrupling the sample can halve an SE in that setting. This is an approximation, not a promise for any enlarged database.

Repeating highly dependent information may add less precision. Increasing observations while leaving a regressor endogenous can make an estimate concentrate around the wrong value. The next large-sample lesson will separate these ideas explicitly. For today, tie any proposed sample expansion to the sampling structure and the comparison it improves.

Illustrative rate: \(\operatorname{SE}\propto n^{-1/2}\)

Moving from 100 to 400 observations multiplies the standard error by \(\sqrt{100/400}=1/2\).

### 47. Use the evidence to identify the next useful step

> **Previous**  Four times as many independent observations can halve a standard error.  
> **Week 6**  What happens as the sample grows if a cause is missing from the model?  

Precision, fit and design can require different improvements.

An imprecise but credible comparison may benefit from more informative observations. A precise but confounded comparison may require better measurement or a different design. A poor functional form may require a model that represents nonlinear relationships more adequately.

These are different diagnoses. Explain why a proposed next step addresses the concern you have actually observed. This habit helps an empirical report remain useful even when the first regression does not settle the policy question. A statistically significant coefficient is not the only possible contribution of an applied analysis.

An imprecise but credible comparison may benefit from more informative observations.

These are different diagnoses.

**Practice:** A very precise estimate ignores the learning needs that prompted hiring. Would doubling the number of districts address this?

**Explanation:** No. Seek earlier measures of need or a more credible source of variation in hiring.

## Worked example · Is the effect necessarily large?

**Class slide 12**  Move from a confidence interval to a decision. Compare the range of plausible slopes with a useful improvement.

A slope estimate is −2 score points per extra student. Its standard error is 1 point. Use a large-sample normal approximation with a valid standard error.

Can we rule out a decline of only one tenth of a point?

The estimate is two standard errors below zero. The interval just excludes zero, yet it still allows a very small effect.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=05&slide=7&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  Can an interval exclude zero and still include gains below a policy target?
