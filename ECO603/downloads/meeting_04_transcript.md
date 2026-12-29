# 04. Multiple regression: OLS properties and partialing out

Show which variation identifies the fitted slope and why its precision can change.

## Full class

### 01. What makes an OLS comparison informative and precise?

> **Week 3**  Two districts can differ in staffing even after we account for income and language share.  
> **Next**  How can two districts change rank after we account for income?  

Last week we held income and language share fixed. Suppose they predict 20 students per teacher but we see 18. How does that gap of −2 help determine the adjusted slope?

Two districts with the same measured income and language composition can still have different staffing. Which part of the staffing data drives the adjusted slope? We will isolate that part by subtracting what the controls predict.

Once we know how each district contributes to the slope, we can ask two questions about repeated samples. Does the estimate center on the population coefficient? How widely does it vary? The same slope calculation lets us answer both questions under explicit assumptions.

For each district, subtract what income and language share predict from both its score and its staffing ratio.

Use the two gaps to estimate the staffing slope. Then ask how much that slope might change in a new sample.

### 02. Can two very different districts be informative?

> **Previous**  The adjusted slope uses staffing gaps left after accounting for controls.  
> **Next**  What do we keep after predicting scores from the controls?  

Income predicts a score of 620 in one district and 710 in another. Their scores are 625 and 705.

Take observed minus predicted in each case.

Which district performed better relative to what income predicted?

**Solution**

The first is five points above its prediction. The second is five below. Subtracting the fitted component reverses the ranking.

### 03. First remove controls from the outcome

> **Previous**  A lower score can be farther above its predicted value than a higher score.  
> **Next**  Why subtract a prediction from staffing as well as from scores?  

Use the same subtraction as in Week 2. Here the fitted score uses only income and English learner share. Call the score residual \(rY\). What does its sign tell us?

To isolate the score variation beyond the controls, first fit score using language share, income and an intercept, leaving staffing out. For each district, subtract this fitted score from its observed score. Call the resulting score remainder rY. It is measured in score points and can be positive or negative.

The hat over the linear prediction in the displayed notation means an estimated value from that supporting regression. It does not claim that every feature of the true conditional mean is exactly linear. This first subtraction removes the part that the specified control columns reproduce in the sample. We next perform a matching subtraction for staffing. Both must use the same observations and controls.

Regress the score on the controls and save the residual \(rY_i=Y_i-\widehat Y_{i,\mathrm{controls}}\).

rY remains in score points. A positive gap means the district scores above the prediction from its controls.

### 04. Then remove the same controls from staffing

> **Previous**  The score residual measures points above or below the predicted score.  
> **Next**  How do we find staffing gaps when the only control is a group indicator?  

Residualizing means subtracting the fitted value. Now predict staffing \(X\) with the same districts, language share \(Z\), income \(W\) and an intercept. How crowded is the district relative to that prediction?

Regress X on the same intercept, Z and W and save rX. It tells us whether a district has more or fewer students per teacher than those controls predict. The controls, observations and linear fitting rule must match those used to residualize Y.

Removing controls only from Y is not the same calculation. The raw X still contains its relationships with Z and W. The adjusted slope uses the part of X left after those relationships are accounted for. This step explains why 'controlling for income' does more than subtract one fitted number from the outcome.

\(rX_i=X_i-\widehat E_{\mathrm{linear}}(X_i\mid Z_i,W_i)\) A positive \(rX_i\) means more students per teacher than the controls predict.

### 05. Remove a group average by hand

> **Previous**  Both predictions must use the same districts and the same controls.  
> **Next**  Where does the first real district land on the residual plot?  

For a four-district example, replace the controls with a group indicator. It equals 0 in group A and 1 in group B. Use an intercept as well.

The ratios are 18 and 22 in A, 14 and 16 in B. The fitted group means are 20 and 15.

Record the four staffing gaps. What does their within-group sum tell us?

District | A1 | A2 | B1 | B2
--- | --- | --- | --- | ---
Staffing ratio | 18 | 22 | 14 | 16
Staffing gap | ? | ? | ? | ?

**Solution**

District | A1 | A2 | B1 | B2
--- | --- | --- | --- | ---
Staffing ratio | 18 | 22 | 14 | 16
Staffing gap | −2 | +2 | −1 | +1

The gaps are \((-2,2,-1,1)\). They add to zero within each group. Group membership alone cannot explain the remaining linear variation.

### 06. Follow one district through both subtractions

> **Previous**  Staffing gaps from each group mean add to zero within that group.  
> **Next**  How do score gaps line up with staffing gaps in the four-district example?  

Now find the first real district on the plot. Both predictions use income, language share and an intercept.

Follow the first district. Its score is 690.80. A regression using language share, income and an intercept predicts 672.92. Observed minus predicted gives a score remainder of about 17.88 points.

Now use a different regression with staffing as the outcome and the same controls. The actual ratio is 17.89 students per teacher. The predicted ratio is 19.06. Observed minus predicted gives about minus 1.17 students per teacher.

Find the point on the plot. The staffing remainder is the horizontal coordinate and the score remainder is the vertical coordinate. This district has fewer students per teacher and a higher score than predicted by the controls. Zero on either axis means the observation matches its prediction. The fitted line through the remainders uses this comparison across all districts.

Actual first district: \(rY\approx690.80-672.92=17.88\) score points.

\(rX\approx17.89-19.06=-1.17\) students per teacher.

**Practice:** On a plot with staffing gaps across and score gaps up, where is this district relative to zero?

**Explanation:** Left by 1.17 students per teacher and up by 17.88 score points.

### 07. Make the same subtraction for scores

> **Previous**  The first district scores above its prediction with fewer students per teacher.  
> **Next**  How do the two sets of residuals recover the full model’s staffing slope?  

Return to the four districts in groups A and B. Scores are 660 and 650 in group A and 690 and 686 in group B.

Subtract each group’s own mean of 655 or 688.

Pair the resulting score gaps with staffing gaps \((-2,2,-1,1)\).

District | A1 | A2 | B1 | B2
--- | --- | --- | --- | ---
Score | 660 | 650 | 690 | 686
Score gap | ? | ? | ? | ?

**Solution**

District | A1 | A2 | B1 | B2
--- | --- | --- | --- | ---
Score | 660 | 650 | 690 | 686
Score gap | +5 | −5 | +2 | −2

Score gaps are \((5,-5,2,-2)\). Higher staffing ratios go with lower scores within both groups. The two group means no longer drive the comparison.

### 08. Regress the two remainders on each other

> **Previous**  Within both groups, higher staffing ratios go with lower scores.  
> **Next**  Which group contributes more to the slope for our four districts?  

Plot the score gaps \(rY\) against the staffing gaps \(rX\). Both average zero because both fits used an intercept. Which earlier slope formula can we use?

Imagine changing the labels on the axes of our first scatterplot. Zero now means the value predicted by the controls. A district in the upper left has fewer students per teacher and higher scores than its controls predict. That district pulls the slope down.

Use the simple slope formula from Week Two. Both sets of gaps already average zero, so we can multiply them directly. Divide the sum of products by the sum of squared staffing gaps.

Why does this work? Last week we saw that residuals have zero product sums with the inputs used to fit them. The staffing gaps therefore balance against every control. Subtracting the part of scores predicted by those controls leaves the numerator unchanged.

The theorem on the slide is often called F W L, after the initials of the three authors. This slope equals the staffing slope in the full regression on the same districts. We have explained which comparisons determine the number. We still need our graph to judge whether those comparisons are credible.

The gaps are already centered. With staffing variation, \(\widehat\beta_1=\frac{\sum_i rX_i rY_i}{\sum_i rX_i^2}\).

The staffing gaps have zero product sums with the controls. Subtracting any fitted combination of those controls from scores leaves the numerator unchanged.

The Frisch–Waugh–Lovell (FWL) theorem gives the full regression’s staffing slope when we use the same rows and controls.

**Practice:** If we add the same five points to every score, what happens to this slope?

**Explanation:** The intercept in the score regression rises by five points. The score gaps are unchanged, so the slope is unchanged too. To see why the formula works, multiply the full fitted equation including its residual by \(rX_i\) and sum. The intercept, controls and residual contribute zero. Since \(X_i\) equals its control prediction plus \(rX_i\), the staffing term contributes \(\widehat\beta_1\sum_i rX_i^2\).

### 09. Recover the partial slope from four districts

> **Previous**  Regressing score gaps on staffing gaps gives the adjusted staffing slope.  
> **Next**  Why can we use the original scores once we have adjusted staffing?  

Use the four pairs of gaps in order A1, A2, B1, B2. Compare the common slope with the slope in each group.

The numerator is \((-2)5+2(-5)+(-1)2+1(-2)=-24\).

Compute the sum of squared staffing gaps. Which group contributes more to that sum?

District | A1 | A2 | B1 | B2
--- | --- | --- | --- | ---
Product of gaps | ? | ? | ? | ?
Squared staffing gap | ? | ? | ? | ?

**Solution**

District | A1 | A2 | B1 | B2
--- | --- | --- | --- | ---
Product of gaps | −10 | −10 | −2 | −2
Squared staffing gap | 4 | 4 | 1 | 1

The denominator is 10 and the common slope is \(-2.4\). Group slopes are \(-2.5\) and \(-2\). Group A contributes eight of the ten units of usable variation.

### 10. Why can we leave the outcome in levels?

> **Previous**  Group A supplies eight of the ten units of squared staffing variation.  
> **Next**  Which slope in the full Stata regression are we trying to reproduce?  

Regress staffing on an intercept and income \(W_i\). Call the resulting staffing residual \(r_i\).

The part removed from scores is \(a+bW_i\). Its product sum with \(r_i\) is \(a\sum_i r_i+b\sum_i r_i W_i\).

Which least squares conditions make both terms disappear?

**Solution**

The staffing regression has an intercept and income, so \(\sum_i r_i=0\) and \(\sum_i r_i W_i=0\). Removing the predicted part of scores therefore leaves the numerator unchanged. Adjusting only scores would leave the wrong denominator.

### 11. Read the full regression first

> **Previous**  The staffing gaps have a zero product sum with the fitted part of scores.  
> **Next**  How closely does the slope from the two sets of residuals match?  

When we hold income and language share fixed, one additional student per teacher goes with about 0.069 fewer fitted score points. Does the two-step calculation agree?

With staffing, language share and income in the same model, the staffing slope is about minus 0.069 score points per student per teacher. The coefficient-only display lets us compare this with the result from the two residual variables. Check that the control list and the sample are identical before comparing the numbers.

The estimate is close to zero in this specification. This describes the adjusted observational comparison in these data. It does not show that every teacher-hiring intervention has zero effect: the causal interpretation still depends on the assignment argument and on the population to which the question applies. The purpose of the next calculation is to reproduce this particular coefficient from its underlying variation.

Full-model staffing coefficient: \(-0.068776\)

Controls: language share, income and an intercept.

```text
. quietly regress score str el income

. matrix list e(b), format(%10.6f)

e(b)[1,4]
           str          el      income       _cons
y1   -0.068776   -0.488267    1.494517  640.315497
```

### 12. Verify the FWL identity in Stata

> **Previous**  The full model gives a staffing slope near −0.069 after both controls.  
> **Next**  What does a zero on either axis of the district plot mean?  

In the Stata command, ry is the score gap and rx the staffing gap. The option noconstant fits through zero. Compare the slope with −0.068776.

The residual-on-residual coefficient matches the staffing coefficient in the full regression. This is the Frisch–Waugh–Lovell result, abbreviated FWL. It is an exact least-squares identity when both subtractions use the same observations and control columns as the full fit. The residual regression needs no extra intercept because both remainders already have zero means.

This identity concerns the coefficient. It does not make every uncertainty calculation from a manual residual regression identical to the full model's calculation. Those calculations can use different assumptions about error spread and different counts of fitted coefficients. First verify the coefficient and explain the two residual axes. We will then define how a coefficient varies across repeated samples and how to estimate that spread.

FWL: the same adjusted coefficient from compatible residuals.

A coefficient identity does not make every printed uncertainty calculation identical.

```text
. quietly regress ry rx, noconstant

. matrix list e(b), format(%10.6f)

symmetric e(b)[1,1]
           rx
y1  -0.068776
```

### 13. Read the residual axes in real units

> **Previous**  Matching controls and observations gives the same staffing slope in both fits.  
> **Next**  How could we apply the two subtractions to wages and schooling?  

They are deviations, not new measurements.

The horizontal axis measures students per teacher above or below the level predicted by the controls. The vertical axis measures score points above or below its predicted baseline. A point at zero on one axis does not mean the district has zero students or a zero test score.

The fitted line summarizes how these adjusted deviations move together. Its slope retains units of score points per additional student per teacher. Use the graph to explain which variation the full coefficient uses, then ask whether that variation is plausibly unrelated to omitted learning determinants. The residual plot makes the question visible but does not answer it automatically.

**Practice:** What does a point at zero horizontally and +5 vertically tell us?

**Explanation:** Staffing matches its prediction. The score is 5 points higher than income and language share predict.

### 14. Partialing out

> **Previous**  A zero gap means the district matches what its controls predict.  
> **Next**  Which two sets of worker residuals give the adjusted schooling slope?  

What would be left of wages and schooling after removing their linear relationships with experience?

Suppose we use schooling and experience to explain wages. How would you use FWL to estimate the schooling coefficient?

Name both variables that are residualized and list the identical controls used in both subtractions.

**Practice:** Suppose we use schooling and experience to explain wages. How would you use FWL to estimate the schooling coefficient?

### 15. Partialing out: explanation

> **Previous**  Experience is the control in the wage comparison.  
> **Next**  What can a zero sum of district residuals tell us about hiring decisions?  

Use the same workers and the same experience controls for both subtractions.

Regress wages on an intercept and experience and save the residuals. Regress schooling on the same intercept and experience and save those residuals. Regress wage residuals on schooling residuals without another intercept. Its slope equals the schooling coefficient in the full regression on the same observations. Both subtractions must remove exactly the same control columns.

Regress wages on an intercept and experience and save the residuals. Regress schooling on the same intercept and experience and save those residuals. Regress wage residuals on schooling residuals without another intercept. Its slope equals the schooling coefficient in the full regression on the same observations. Both subtractions must remove exactly the same control columns.

### 16. Residual versus error

> **Previous**  Use the same workers and experience controls to adjust wages and schooling.  
> **Next**  How could unmeasured student needs still affect the comparison?  

Imagine a district hires teachers because its pupils need more help. Would the residuals still sum to zero?

OLS with an intercept gives residuals summing to zero. Does that verify \(E(u\mid X)=0\) in the population?

Use what is observed after fitting to distinguish a residual from the unobserved population error.

**Practice:** OLS with an intercept gives residuals summing to zero. Does that verify \(E(u\mid X)=0\) in the population?

### 17. Residual versus error: explanation

> **Previous**  The residual sum comes from the fitting rule.  
> **Next**  If we drew another sample, which number would we record to study precision?  

A check on fitted residuals cannot tell us why districts hired teachers.

Suppose districts hire more teachers when students need extra help. If we leave that need out, it enters the population error and can be related to staffing. Yet least squares with an intercept still makes the residuals sum to zero. That check tells us how the line was fitted. It cannot verify zero conditional mean.

True by construction
\(\sum_i e_i=0\)

A separate population claim
\(E(u\mid X)=0\)

If staffing responds to unobserved learning needs, the first equality can hold while the second fails.

### 18. What goes into one repetition?

> **Previous**  Districts may hire teachers in response to needs missing from the model.  
> **Next**  How does the spread of scores differ from the spread of estimated slopes?  

If we drew another sample, which number would we record to study precision?

Imagine two jars. The first contains one slip per district, with its score. For the second jar, draw a whole sample of districts, fit the line, and write down just the slope. Repeat with fresh samples. Which jar tells us how much a slope estimate varies across samples? The second. We changed what each slip represents.

Jar A has one score per district.

Jar B has one fitted slope per fresh sample of the same size, drawn and analyzed the same way.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=04&mode=class&page=18&v=9f05888e8466).

**Practice:** Which slips describe sampling uncertainty about the staffing slope?

**Explanation:** Use Jar B. Jar A tells us how scores vary across districts, even if we already know the slope.

### 19. An outcome distribution is not a sampling distribution

> **Previous**  The spread of repeated slope estimates measures how much the estimate varies across samples.  
> **Next**  How do we measure the spread of three equally likely slope estimates?  

Suppose a second research team repeats our study. Each team gets a file of districts and reports one staffing slope. What would we plot to study precision?

Imagine making two graphs. What would count as one dot on each graph?

On the first graph each district contributes one test score. Wide differences tell us how much scores vary across districts.

On the second graph each research team contributes just one number, the fitted staffing slope from its entire sample. The distribution of these estimates over possible repetitions is called the sampling distribution.

Keep the sample size, the drawing rule and the regression the same. The closer those slopes usually fall to their own average, the more precise the estimate. They might all be close to the wrong number. Which graph could tell us about precision? Could either graph alone rule out a missing common cause?

One score per district gives a distribution of outcomes. Its horizontal axis measures score points.

One slope per sample gives a sampling distribution. Its axis measures score points per additional student per teacher.

Keep the sampling rule, sample size and estimation method fixed. The spread of the slopes measures sampling uncertainty.

**Practice:** If 100 teams each use 420 districts and report one slope, how many slopes go into the second graph?

**Explanation:** There are 100 slope estimates. Each uses 420 observations. A tight cluster can still be centered away from the target.

### 20. What varies in a repeated sample?

> **Previous**  A sampling distribution describes estimates from repeated samples.  
> **Next**  How many residuals can we choose freely once we fit the mean?  

Suppose three studies of the same relation return slopes of \(-3,-2,-1\).

Imagine for this example that these are the only possible estimates and each is equally likely.

Find the mean, variance and standard deviation. Which measure of spread uses the original slope units?

**Solution**

The mean is \(-2\). The variance is \((1+0+1)/3=2/3\) in squared units. The standard deviation \(\sqrt{2/3}\) has the same units as the slope and its mean.

### 21. Why does fitting a mean use one piece of information?

> **Previous**  Their variance averages squared distances from the mean slope.  
> **Next**  How do we measure spread and count the information left after fitting a line?  

Predict the same score for three districts with scores 62, 65 and 68. Choose their mean, 65.

So far we measured spread using all the possible values in an example. Now suppose we have just three districts. Their scores are sixty two, sixty five and sixty eight. Fit a single number to all three. The mean is sixty five. The first two residuals are minus three and zero. Can you tell me the third without seeing that last score? It has to be three, because the residuals sum to zero. We call the number of freely varying residuals the residual degrees of freedom. Here we have two.

Two residuals are \(-3\) and \(0\). Because the residuals add to zero, the last one has to be \(+3\).

Residual degrees of freedom count how many residuals can still vary freely. Here three observations minus one fitted mean leaves two.

**Practice:** Suppose the first two residuals were 1 and 4. What must the last one be? Could we choose it independently?

**Explanation:** The last residual must be −5. In ordinary least squares, each extra input column imposes one more restriction if it cannot be built from the other columns.

### 22. Describe spread before estimating uncertainty

> **Previous**  Fitting the mean imposes one restriction on the residuals.  
> **Next**  How can one sample help us estimate the spread of fitted slopes?  

Write \(n\) for the number of districts and \(p\) for the number of independently fitted coefficients. With \(k\) slopes and an intercept, \(p=k+1\). For three slopes, \(420-4=416\) residual degrees of freedom remain.

For the three equally likely numbers zero, one and two, the mean is one. Their squared distances from the mean are one, zero and one. Averaging gives a variance of two thirds. The square root, about 0.816, is the standard deviation and has the original units. Variance has squared units.

The same calculation can describe scores across districts or coefficient estimates across repeated samples. These are different distributions. A standard error estimates the standard deviation of an estimator, not the standard deviation of individual outcomes. We do not observe all repeated samples, so we use a formula justified by assumptions about sampling and the errors. Degrees of freedom count independent residual directions left after fitting parameters. A regression with n observations and p nonredundant fitted coefficients, including the intercept, has n minus p residual degrees of freedom.

For equally likely values \(0,1,2\), the mean is 1 and the variance is \((1+0+1)/3=2/3\).

Standard deviation: \(\sqrt{2/3}\approx0.816\)

Residual degrees of freedom: \(n-p\), with \(p=k+1\) including the intercept.

### 23. A standard error estimates the estimator’s spread

> **Previous**  Taking the square root of the variance restores the original units.  
> **Next**  When do the fitted slopes average to the population slope?  

Suppose a slope estimate is −2 and its standard error is 0.5. How far is the estimate from −1, measured in standard errors?

A one point gap might be large or small. We need a scale. Think of the graph of slopes we would get from repeated samples.

The standard error estimates the spread of those slopes. To standardize a gap, divide it by the standard error. Here, minus two is one point below minus one. Divide by one half. Our estimate is two standard errors below the proposed value.

In the actual district regression, the robust standard error is about zero point four three three. Robust means the calculation allows different error variances across districts. We call this heteroskedasticity. For now we assume independent districts and a large sample.

A bell curve called the standard normal gives us a reference. About ninety five percent of it lies within one point nine six units of zero. Before using that fact to judge a gap, we need to know where our slopes are centered.

The standard error (SE) estimates the spread of the slope across samples. Standardize the gap by dividing it by the SE. \(\frac{-2-(-1)}{0.5}=-2\)

In our district regression with language share, the robust SE is about 0.433. It allows the error variance to differ across districts, a condition called heteroskedasticity.

A standard normal distribution is a bell curve with mean 0 and variance 1. About 95% lies between −1.96 and 1.96. Week 5 asks when that comparison is justified.

**Practice:** Keep the gap at −1 but double the standard error to 1. What is the standardized gap?

**Explanation:** It is now −1. The estimate is one standard error below the proposed value.

### 24. Unbiasedness concerns repeated samples

> **Previous**  A standard error estimates how much the slope varies across samples.  
> **Next**  How does each district’s error enter the slope estimate?  

Use staffing gaps \(rX_i\) from the full set of controls. Keep all input values, denoted by \(\mathcal X\), fixed. If we could draw new outcomes, where would the slopes be centered?

A precise estimate can still miss its target. To study the center, keep the districts’ inputs fixed and imagine drawing their outcomes again.

Look at the weight on a score. Divide that district’s staffing gap by the sum of all squared staffing gaps. A district with a gap of zero has no direct weight in this slope.

Substitute the population equation for the scores. The control terms disappear for the same reason as before. The staffing term gives the true slope. What remains is a weighted sum of the population errors.

If every error averages zero given all the inputs, this weighted sum also averages zero. The weights stay fixed across these repetitions. That is conditional unbiasedness. It describes the average of the estimates. It gives no guarantee about how close any single estimate will be.

With positive remaining variation, the weight on score \(i\) is \(w_i=rX_i/\sum_j rX_j^2\). Its sign comes from the staffing gap.

Substitute the population equation into the slope formula. The controls drop out. \(\widehat\beta_1-\beta_1=\sum_i w_i u_i\)

If \(E(u_i\mid\mathcal X)=0\) for every district, then \(E(\widehat\beta_1\mid\mathcal X)=\beta_1\). This is conditional unbiasedness.

**Practice:** If −3, −2 and −1 are equally likely estimates of a true slope of −2, is the estimator unbiased?

**Explanation:** Yes. The three estimates average −2, even though two miss the target.

### 25. Where can estimation error enter?

> **Previous**  Zero mean errors at fixed regressors make the slope conditionally unbiased.  
> **Next**  How does a change in one district’s score move the fitted slope?  

Let \(r_i\) be staffing gaps after removing the controls. Write \(S=\sum_i r_i^2>0\).

Write staffing as its fitted part plus \(r_i\). The fitted part has zero product sum with \(r_i\), so \(\sum_i r_iX_i=S\). Substitute the population equation into \(\hat\beta_1=\sum_i r_iY_i/S\).

The controls drop out and \(\sum_i r_iX_i=S\). What remains?

**Solution**

The estimation error is \(\widehat\beta_1-\beta_1=\sum_i(r_i/S)u_i\). At fixed regressors the weights are fixed. Zero conditional means of the errors then give conditional unbiasedness.

### 26. What weight falls on a district?

> **Previous**  The slope error is a weighted sum of the districts’ population errors.  
> **Next**  When does more variation in adjusted staffing improve precision?  

For the four gaps \((-2,2,-1,1)\), the sum of squares is 10.

The slope weights are \((-0.2,0.2,-0.1,0.1)\).

Increase only the second score by five points. Then increase every score by five.

**Solution**

The first change raises the slope by \(0.2(5)=1\). The common change cancels because the weights add to zero.

### 27. Precision depends on usable regressor variation

> **Previous**  A common increase in all scores cancels because the slope weights sum to zero.  
> **Next**  How does the sum of squared staffing gaps enter the slope variance?  

Assume the population errors have the same conditional variance \(\sigma^2\) and are uncorrelated across districts given all inputs. We estimate that variance by \(s^2\) using the residuals.

Start with the weighted error sum for the staffing slope. Suppose that, given the regressors, errors from different districts are uncorrelated and each has variance sigma squared. The variance of the weighted sum is sigma squared times the sum of squared weights. Substituting the weights gives sigma squared divided by the sum of squared staffing remainders. Equal conditional error variance is called homoskedasticity.

Look at the four staffing gaps. Their squares add to ten. Double every gap, keeping the error variance fixed. The squares now add to forty. That cuts the variance of the slope to a quarter, so its standard deviation falls by half.

To estimate sigma squared, divide the sum of squared residuals by the residual degrees of freedom. Why do we subtract p from n? We have n districts. Fitting p independent coefficients, including the intercept, imposes p restrictions on the residuals. That leaves n minus p independent pieces of information about the error variance. Substitute this estimate into the variance formula for the slope. Take the square root to get its conventional standard error.

When controls predict staffing very closely, the staffing remainders are small and the same amount of error variation can produce a less precise slope. A control can improve the comparison while leaving less independent variation for estimating the coefficient.

Given equal conditional variances and zero error correlation across districts, \(\operatorname{Var}(\widehat\beta_1\mid\mathcal X)=\sigma^2/\sum_i rX_i^2\).

\(s^2=\sum_i\widehat u_i^2/(n-p)\), with \(p\) counting the intercept.

Conventional \(SE(\widehat\beta_1)=\sqrt{s^2/\sum_i rX_i^2}\).

### 28. Derive the precision formula

> **Previous**  With equal error variances and no correlation, wider gaps improve precision.  
> **Next**  How much does precision improve if we double every staffing gap?  

Hold all regressors fixed. Assume errors have common variance \(\sigma^2\) and zero covariance across districts.

The error in the slope is a weighted sum with weights \(r_i/S\).

Add the squared weights times the error variance. Which factor cancels?

**Solution**

The variance is \(\sigma^2\sum_i r_i^2/S^2=\sigma^2/S\). With unequal variances the terms no longer share one common factor.

### 29. Why does the spread after adjustment matter?

> **Previous**  With these assumptions, we divide error variance by the sum of squared gaps.  
> **Next**  What happens when one predictor almost perfectly tracks another?  

Keep the conditional error variance at 40 and assume errors are uncorrelated across districts.

Imagine that income predicts staffing almost perfectly.

Small staffing gaps after adjustment leave us with a slope variance of four in this example.

Double every gap and the variance falls to one, so the standard deviation falls by half.

Income explains most of the original spread in staffing.

If the remaining squared gaps sum to 10, the slope variance is \(40/10=4\).

If they sum to 40, the variance is 1. The standard deviation falls from 2 to 1.

### 30. Multicollinearity reduces separate information

> **Previous**  In this model doubling all gaps halves the standard deviation of the slope.  
> **Next**  Which coefficients can we recover if staffing is an exact function of income?  

If income almost predicts staffing, small staffing gaps remain. If it predicts staffing exactly, all those gaps are zero. What difference does this make?

Multicollinearity describes strong linear relationships among regressors. With exact dependence, separate coefficients cannot be estimated. With strong but imperfect relationships, OLS can still be unbiased under exogeneity, but some coefficients may be imprecise because little independent variation remains.

Watch the vertical gaps between the points and the line. As the gaps shrink, we have less information to separate the two slopes. Once every point lies on the line, there is no separate variation left.

For example, including income measured in dollars and the same income divided by one thousand creates exact dependence. Including income and a related but distinct education measure creates a different issue. The first is a redundant equation. The second may be a legitimate but demanding comparison. Always connect the numerical diagnostic to the variables' definitions.

Multicollinearity describes strong linear relationships among regressors.

For example, including income measured in dollars and the same income divided by one thousand creates exact dependence.

### 31. What fails when the remaining gaps are zero?

> **Previous**  Closely related predictors leave little variation for separating their slopes.  
> **Next**  What if two controls move together but still have some separate variation?  

Suppose the staffing ratio \(X\) is exactly determined by income \(W\) in every district. We have \(X=30-0.4W\).

Substitute this identity into the fitted equation \(a+bX+cW\).

Which combinations of coefficients can still be learned?

**Solution**

Only \(a+30b\) and \(c-0.4b\) appear. Multiple triples give the same predictions. The separate staffing slope cannot be recovered from these rows.

### 32. Collinearity

> **Previous**  Exact dependence lets different coefficient choices give the same predictions.  
> **Next**  Does a strong link between controls necessarily bias their slopes?  

If two controls move almost together, which part of their variation distinguishes their slopes?

Two controls are highly correlated but neither is an exact linear combination of the others. Does this alone create omitted-variable bias?

Ask whether X still changes after the other regressors have been accounted for. Lack of separate variation is the key issue.

**Practice:** Two controls are highly correlated but neither is an exact linear combination of the others. Does this alone create omitted-variable bias?

### 33. Collinearity: explanation

> **Previous**  Each control still has some variation left after accounting for the others.  
> **Next**  Under what conditions does least squares have the smallest variance?  

Almost identical controls leave little information about their separate coefficients.

No. Under exogeneity, it need not bias OLS. It can reduce precision because there is little independent regressor variation. Exact collinearity is different: a separate coefficient is not identified in that specification.

No. Under exogeneity, it need not bias OLS. It can reduce precision because there is little independent regressor variation. Exact collinearity is different: a separate coefficient is not identified in that specification.

### 34. Efficiency needs additional error assumptions

> **Previous**  Strong overlap can reduce precision even if the slope remains unbiased.  
> **Next**  How does weighting two unbiased measurements change their precision?  

Compare unbiased rules that weight outcomes using the observed inputs. Assume separate variation in each input, zero conditional mean errors, equal conditional variances and zero conditional covariance across districts.

Suppose several procedures estimate the same slope without bias. To compare their precision, restrict attention to linear estimators: each is a weighted sum of the observed outcomes with weights determined by the regressors.

Under the Gauss–Markov assumptions, OLS has the smallest conditional variance in this class. We need a unique linear fit, zero conditional-mean errors, equal conditional error variance and zero error correlation across observations. This is why OLS is called the best linear unbiased estimator, or BLUE, under these conditions. The efficiency result gives a reason to use OLS when its variance assumptions fit the application. Unequal variances can change the efficiency comparison while the conditional unbiasedness argument still holds.

Linear estimators weight the observed outcomes using the regressors.

Gauss–Markov gives OLS minimum conditional variance among linear unbiased estimators under its assumptions.

BLUE means best linear unbiased estimator.

### 35. What does a claim of efficiency compare?

> **Previous**  The efficiency result compares linear unbiased estimators.  
> **Next**  How can we measure the overlap between staffing and the other regressors?  

In estimating a common mean, two independent measurements each have variance 4 and the same expected value.

Compare equal weights with 0.8 and 0.2. For independent measurements with variance 4 and weights \(a,b\), the variance of the weighted sum is \(4a^2+4b^2\).

Compute both variances. Why was it important to check the means first?

**Solution**

Both estimates are unbiased. Their variances are 2 and 2.72. A constant would have zero variance but generally miss the target. The comparison class matters.

### 36. Use VIF as a description, not a decision rule

> **Previous**  Equal weights reduce variance for these equally noisy independent measurements.  
> **Next**  How does a variance multiplier translate into a standard error multiplier?  

The variance inflation factor (VIF) measures how much linear overlap raises slope variance at fixed error variance and total input spread. For staffing, first predict staffing with all other controls.

The variance inflation factor, VIF, describes how much a regressor overlaps linearly with the other included regressors. Choose regressor j, predict it from the other regressors and an intercept, and call that supporting regression's fit R subscript j squared. The factor is one divided by one minus that R squared. A value near one indicates little overlap. It grows when the other columns predict most of the regressor's variation.

In the conventional equal-error-variance formula, this overlap inflates the coefficient's variance relative to otherwise comparable separate regressor variation. It is not a universal model-selection threshold. Removing a needed common-cause control because its VIF is large can make the causal comparison worse. Use the diagnostic to explain limited separate information, then consider more informative data or another design.

\(VIF_j=1/(1-R_j^2)\)

\(R_j^2\): fit from predicting regressor \(j\) with the other control columns.

No universal VIF cutoff certifies a causal model.

**Practice:** If the other controls explain three quarters of the staffing variation, by what factor does the conventional standard error rise, holding error variance and total staffing variation fixed?

**Explanation:** The variance multiplier is \(1/(1-0.75)=4\). The standard error is multiplied by \(\sqrt{4}=2\). This does not decide whether omitting a control is justified.

```text
. quietly regress score str el income

. estat vif

    Variable |       VIF       1/VIF  
-------------+----------------------
      income |      1.14    0.873929
          el |      1.12    0.891206
         str |      1.07    0.931159
-------------+----------------------
    Mean VIF |      1.11
```

### 37. Translate variance inflation into standard errors

> **Previous**  Better predictions of staffing by controls raise its variance inflation factor.  
> **Next**  How can we reconstruct the staffing precision calculation in Stata?  

For a hypothetical example with much more overlap than the district file, suppose the controls predict staffing with \(R^2=0.84\).

Hold the total staffing variation and error variance fixed. The remaining fraction is \(1-0.84=0.16\).

Calculate the variance inflation factor and the multiplier for the standard error.

**Solution**

The variance multiplier is \(1/0.16=6.25\). The standard error multiplier is 2.5. Comparing two actual specifications can also change the error variance.

### 38. Reconstruct precision and the degrees of freedom

> **Previous**  The standard error multiplier is the square root of the variance multiplier.  
> **Next**  How do the full model and the residual fit compare across 420 districts?  

Count the coefficients, including the intercept, before estimating the error variance.

Run score on str, el and income using schools.csv. Reconstruct s squared as SSR/(n-p), identify p, and explain the staffing VIF. Then compare the full staffing coefficient with the residual-on-residual coefficient. State which equality is algebraic and which variance claims require additional assumptions.

**Practice:** Run score on str, el and income using schools.csv. Reconstruct s squared as SSR/(n-p), identify p, and explain the staffing VIF. Then compare the full staffing coefficient with the residual-on-residual coefficient. State which equality is algebraic and which variance claims require additional assumptions.

### 39. Reconstruct precision and the degrees of freedom: explanation

> **Previous**  The calculation counts every fitted coefficient, including the intercept.  
> **Next**  Why do we divide by fewer than 24 in the smaller example?  

Subtract one degree of freedom for each independently fitted coefficient.

Count three slopes and the intercept. That gives four fitted coefficients, so 420 districts leave 416 residual degrees of freedom. Divide the full model's residual sum of squares by 416 to obtain about 107.0691 for the estimated error variance.

The staffing variance inflation factor is about 1.07. It describes how much the other regressors predict the staffing column. The full and partialed staffing slopes both equal about minus 0.068776 because they use matching observations and controls.

The coefficient equality is an algebraic result. The conventional variance calculation also assumes equal conditional error variance and uncorrelated errors across districts. Record the model, sample and variance assumptions with your numerical checks.

Four fitted coefficients. Residual degrees of freedom: \(420-4=416\).

Estimated error variance: \(44{,}540.7327/416\approx107.0691\).

Staffing VIF \(\approx1.07\): about 7% more conventional slope variance, for fixed staffing variation and error variance.

Same staffing slope in both fits: \(-0.068776\).

### 40. Why do we count fitted parameters?

> **Previous**  Four coefficients leave 416 residual degrees of freedom in the full model.  
> **Next**  Can subtracting a staffing rule remove every reason districts hire teachers?  

Fit an intercept and three independent slopes to 24 observations. The residual sum of squares is 80.

How many residuals can vary freely once the four fitting conditions hold?

Compare dividing by 24 with the conventional variance estimate.

**Solution**

There are 20 residual degrees of freedom. The usual estimate is \(80/20=4\), above \(80/24\). The standard deviation estimate is 2 in outcome units.

### 41. A residual is not an automatically valid control

> **Previous**  Fitting four independent coefficients leaves 20 residual degrees of freedom.  
> **Next**  Which path should we trace after accounting for the allocation rule?  

In this graph, \(R\) is an observed staffing rule. \(U\) represents unmeasured student needs. Which part of staffing can the rule explain?

Residualization is a way to calculate an adjusted linear slope. It does not authorize adding any predicted or residual quantity to a causal model. If a control is affected by the policy or selected through a shared consequence, partialing it out may change the target or create an unwanted relationship.

Return to the control-selection discussion. First decide which comparison is justified by the economic timing and mechanism. Then use FWL to understand how that specified regression estimates its slope. The order matters: a precise computational identity cannot choose the causal model for us.

In this separate diagram, R is an observed staffing-allocation rule, while unmeasured learning needs U influence staffing and scores. Removing the fitted R component does not block the route through U. Residualization is a calculation on the observed variables. It does not certify that the remaining variation is unrelated to every omitted outcome determinant.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=04&mode=class&page=41&v=9f05888e8466). Try an available control and trace which routes open or close.

### 42. DAG practice: partialing out and hidden needs

> **Previous**  We can subtract only the variation predicted by the observed controls.  
> **Next**  Why can the slope check pass while the staffing comparison remains confounded?  

Can the observed allocation rule account for every reason a district receives extra teachers?

The observed allocation rule R helps explain staffing. Unmeasured needs U affect both staffing and scores. After residualizing staffing and scores on R, has the graph-based identification problem necessarily disappeared? State the route and distinguish the calculation from the assumption.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=04&mode=class&page=42&v=9f05888e8466). Try an available control and trace which routes open or close.

**Practice:** The observed allocation rule R helps explain staffing. Unmeasured needs U affect both staffing and scores. After residualizing staffing and scores on R, has the graph-based identification problem necessarily disappeared? State the route and distinguish the calculation from the assumption.

### 43. DAG practice: partialing out and hidden needs: explanation

> **Previous**  The diagram separates the observed rule from unmeasured student needs.  
> **Next**  How would we describe the adjusted district comparison in plain English?  

Removing the part predicted by the rule can leave an open route through unobserved needs.

The route \(X\leftarrow U\rightarrow Y\) is still open. Removing the fitted contributions of R does not condition on the unobserved common cause U. The FWL coefficient identity can hold exactly while that identification problem remains.

Residualization describes which observed linear variation drives a coefficient. Exogeneity concerns whether the remaining comparison is unrelated to relevant omitted outcome determinants under the model. Those are different statements. A clear empirical report can verify the first by calculation while explaining why the second is, or is not, credible.

The route \(X\leftarrow U\rightarrow Y\) is still open. Removing the fitted contributions of R does not condition on the unobserved common cause U. The FWL coefficient identity can hold exactly while that identification problem remains. Residualization describes which observed linear variation drives a coefficient. Exogeneity concerns whether the remaining comparison is unrelated to relevant omitted outcome determinants under the model. Those are different statements. A clear empirical report can verify the first by calculation while explaining why the second is, or is not, credible.

### 44. Explain what the estimate uses

> **Previous**  Unmeasured needs still affect both staffing and scores in this graph.  
> **Next**  How can we check both fits when we replace income with log income?  

Describe the remaining comparison in ordinary language.

For the school application, say that the staffing coefficient uses variation in student–teacher ratios left after their linear relationships with income and language composition are accounted for. It relates that variation to similarly adjusted scores. This explanation is more informative than saying only that we 'ran a multiple regression'.

Then state the remaining assumption: the adjusted staffing variation must not be related to relevant unobserved determinants in the way ruled out by the chosen error restriction. Readers can now distinguish the calculation from the design claim. They can also see why a small amount of remaining variation may limit precision.

The staffing slope compares differences in staffing and scores left after accounting for income and language share in both regressions.

If unmeasured learning needs still affect both hiring and scores, the remaining variation may be a poor basis for a policy comparison.

### 45. Verify partialing out without misusing its SE

> **Previous**  The slope relates staffing and score gaps after adjusting for the same controls.  
> **Next**  Why do matching staffing slopes come with different reported standard errors?  

Use lab_03.do and reimport schools.csv. Check 420 rows. For each full regression also run it with the option vce(robust). This lets the error variance differ across independent districts. Week 8 explains why.

Open lab zero three to see how we remove the influence of the controls. For your own calculation, start with a fresh copy of the school data. Check that you have four hundred and twenty districts.

First, fit the full model with staffing, language share and income. Keep the staffing slope for comparison.

Next, use language share and income to predict scores. Save the residuals. Repeat that step for staffing. Regress the score residuals on the staffing residuals without an intercept. Does the slope match the one you saved?

Repeat the comparison using log income throughout. For each specification, report the conventional and robust standard errors from the full regression.

[Practice Q04.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=4&q=04.2)

**Practice:** Remove language share and income from both variables. Check the staffing slope against the full fit. Repeat with log income on the same rows. Report the conventional and robust standard errors from each full model.

### 46. Verify partialing out without misusing its SE: explanation

> **Previous**  Both supporting regressions must use the income measure in the full model.  
> **Next**  What records let another researcher reproduce the staffing comparison?  

Compare slopes within each specification on the same 420 districts.

Start with income in levels. The residual regression counts just one slope. That leaves four hundred and nineteen degrees of freedom. The full regression counts four coefficients. That leaves four hundred and sixteen. The conventional standard error rises slightly.

Now allow unequal variances. The full model's robust standard error is about zero point two nine. Only this last comparison isolates the change in the variance calculation.

Repeat with log income throughout. The staffing slope now rounds to minus zero point three eight five. The full model gives a conventional standard error of about zero point two seven two and a robust one of about zero point two nine. Within each row the two ways of computing the slope agree. Across rows we changed the control.

Residual fit, one slope and no intercept. \(419\) degrees of freedom, \(\mathrm{SE}=0.275915\).

Full conventional fit. \(0.275915\sqrt{419/416}\approx0.276908\).

Income  \(b=-0.068776\). Full SEs  \(0.276908\) conventional, \(0.290160\) robust.

Log income  \(b=-0.385338\). Full SEs  \(0.272036\) conventional, \(0.289855\) robust.

[Trace the standard error](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=04&mode=class&page=46&v=9f05888e8466). Change one part of the calculation at a time.

### 47. Make the computation reproducible

> **Previous**  The full model counts all four coefficients when estimating error variance.  
> **Next**  What must we establish before judging uncertainty about a slope?  

The same sample and control set are essential.

The do-file fits the full model, saves the staffing coefficient, creates both supporting-regression residuals and checks the final slope. Use the same controls and observations in every step. A different missing-value sample would change the identity being checked. Name the saved residual variables so that another reader can tell which predictors were removed.

For a reproducible coefficient calculation, retain the data definitions, sample, equation and exact commands. For a causal interpretation, add the separate argument about why the remaining staffing variation is comparable. The next meeting adds uncertainty calculations to this record. A reader should be able to reproduce the arithmetic and distinguish it from the assumptions supplied by the researcher.

Record the sample, control columns, residual definitions and coefficient check.

Reproducibility of a calculation does not establish its causal assumptions.

**Practice:** A colleague used log income only for the score regression. Is the staffing check valid?

**Explanation:** No. Remove the same income measure from both variables and use that measure in the full model on the same rows.

### 48. From OLS properties to statistical inference

> **Previous**  The data definitions, sample, controls and commands identify the calculation.  
> **Week 5**  Which staffing effects are consistent with the estimate and its uncertainty?  

Statistical inference uses sample evidence to judge uncertainty about a population quantity. First check full rank, meaning each column adds separate variation.

Can we estimate two income effects by entering income in dollars and again in thousands of dollars? One column is exactly a multiple of the other. Full rank rules this out. Each column must add some variation beyond the others for a unique solution.

The mean assumption supports unbiasedness. Additional variance assumptions justify the conventional standard error. Next we use that uncertainty to ask which population slopes are compatible with the data.

Unique coefficients require full rank.

Zero conditional mean supports unbiasedness.

Inference needs a justified uncertainty calculation.

## Appendix

Further examples, practice and technical derivations for study after class.

### 49. Matrix notation stacks the same regression equations

> **In class**  Separate variation, mean assumptions and error spread play different roles.  
> **Next**  How can one matrix operation remove the controls from both variables?  

Optional matrix method. Stack one row per district, such as \((1,20)\) for an intercept and staffing of 20. The table \(X\) has \(n\) rows and \(p\) columns. A prime swaps rows and columns. The power \(-1\) denotes a matrix inverse.

Stack the n observed scores in a vertical list called the outcome vector y. Give each district one row of X. The first column is all ones for the intercept. The other columns are the regressors. If there are k regressors, X has p equal to k plus one columns, and the coefficient vector beta has p entries. The prime symbol turns rows into columns, or columns into rows. This operation is called the transpose.

Matrix multiplication forms the product sums in the normal equations. Multiplying the residual list by X prime makes one sum for each regressor and for the intercept. At the OLS fit every one of those sums is zero.

The displayed estimator solves these equations when the columns of X are linearly independent. This means none is an exact combination of the others. We call this full column rank. Under this condition X prime X is invertible. Its inverse undoes multiplication by X prime X. The compact formula computes the same coefficients we found by using the sums.

\(\begin{aligned}y&=X\beta+u\\[2pt]X&\in\mathbb R^{n\times p}\\[2pt]\beta&\in\mathbb R^{p\times 1}\\[2pt]p&=k+1\end{aligned}\)

Let \(\widehat u=y-X\widehat\beta\). With an intercept and staffing, \(X^\prime\widehat u=(\sum_i\widehat u_i,\sum_i x_i\widehat u_i)^\prime=0\).

Under full column rank, \(\widehat\beta=(X^{\prime} X)^{-1}X^{\prime} y\).

**Practice:** Try the three districts from Week 2. Check both sums using residuals \(-5/3,10/3,-5/3\) at 18, 20 and 22 students per teacher.

**Explanation:** \((-5+10-5)/3=0\) and \((-90+200-110)/3=0\).

### 50. The residual-maker gives a compact FWL proof

> **Previous**  Each district contributes one row and each coefficient has its own column.  
> **Next**  Where does the assumption of zero average error enter the matrix proof?  

The columns of \(Z\) hold the controls, including a constant. Assume full column rank and variation in staffing \(x\) after adjustment. \(P_Z\) returns fitted values, \(I\) leaves values unchanged and \(M_Z\) returns residuals.

Let x be the staffing column and let Z contain the intercept and the other controls. The projection matrix P sub Z maps a vector to its fitted values from OLS on Z. The residual-maker M sub Z is the identity matrix I minus that projection. I leaves a vector unchanged, so M sub Z keeps the remainder after fitting on Z.

The residual-maker is symmetric, meaning its transpose equals itself, and idempotent, meaning that applying it twice changes nothing further. It also removes Z exactly. Minimizing the full squared-error criterion over the coefficients on Z therefore leaves a criterion using M sub Z times y and M sub Z times x. Its one-regressor normal equation gives the displayed FWL coefficient. This proves the coefficient identity, while uncertainty still needs assumptions about error variation and an accounting of every fitted coefficient.

\(\begin{aligned}P_Z&=Z(Z^{\prime}Z)^{-1}Z^{\prime}\\[2pt]M_Z&=I-P_Z\\[2pt]M_Z Z&=0\end{aligned}\)

\(\begin{aligned}M_Z^{\prime}&=M_Z\\[2pt]M_Z^2&=M_Z\end{aligned}\)

\(\widehat\beta_x=(x^{\prime} M_Zx)^{-1}x^{\prime} M_Zy\)

### 51. The estimator-error identity shows where unbiasedness comes from

> **Previous**  The residual matrix subtracts the fitted part of each variable.  
> **Next**  How does the matrix formula reflect the variation left after adjustment?  

The design matrix \(X\) collects all the regressor columns, including the column of ones for the intercept.

Substitute y equals X beta plus u into the OLS formula. The result is the true coefficient vector plus X prime X inverse times X prime u. Conditional on the entire design matrix, the matrix weights are fixed. If the error vector has conditional mean zero, the added term averages to zero, giving conditional unbiasedness.

This conclusion requires full rank and the stated sampling and mean assumptions. It does not require normally distributed errors or equal error variances. The weights multiply the observed outcomes linearly, which is the meaning of linear estimator in the later efficiency result. A model can be linear in unknown coefficients even when its regressors contain logs, squares or products.

\(\widehat\beta-\beta=(X^{\prime} X)^{-1}X^{\prime} u\).

\(E[u\mid X]=0\Rightarrow E[\widehat\beta\mid X]=\beta\).

Linearity of the estimator in outcomes and linearity of the model in parameters are distinct statements.

### 52. The conventional variance formula uses usable regressor variation

> **Previous**  At fixed regressors the matrix weights on the population errors are fixed.  
> **Next**  Which estimators does the least squares efficiency theorem compare?  

Equal conditional error variances sit on the diagonal of \(\sigma^2 I\). The zeros elsewhere mean zero covariance between different errors. The subscript \(jj\) picks out diagonal entry \(j\).

Suppose errors have conditional variance sigma squared, are uncorrelated across observations, and have zero mean conditional on the design. Equal conditional variances are called homoskedasticity. A covariance matrix collects the coefficient variances on its diagonal and the pairwise covariances off that diagonal. The covariance matrix of OLS is then sigma squared times X prime X inverse. For a particular regressor j, its variance can also be written using its total centered variation and the R squared from regressing it on the other inputs.

As that auxiliary R squared approaches one, less separate variation remains and the coefficient becomes less precise. Estimate sigma squared by residual sum of squares divided by n minus p, where p counts every fitted coefficient including the intercept. The conventional standard error is the square root of the corresponding estimated variance. Later, unequal variance and dependence will change this covariance formula.

If \(\operatorname{Var}(u\mid X)=\sigma^2I\), \(\operatorname{Var}(\widehat\beta\mid X)=\sigma^2(X^{\prime} X)^{-1}\).

\(\operatorname{Var}(\widehat\beta_j\mid X)=\dfrac{\sigma^2}{SST_j(1-R_j^2)}\), \(SST_j=\sum_i(X_{ij}-\overline X_j)^2\).

\(s^2=SSR/(n-p)\), \(SE_j=\sqrt{s^2[(X^{\prime} X)^{-1}]_{jj}}\).

### 53. Best linear unbiased has a precise comparison class

> **Previous**  With error conditions fixed, less separate variation raises slope variance.  
> **Week 5**  Which staffing effects are consistent with the estimate and its uncertainty?  

An efficiency theorem is conditional on a model and a class of estimators.

Which estimators are we comparing? Each one is a weighted sum of observed outcomes and is unbiased given the regressors. Assume full column rank and zero conditional mean. Also assume that, given the regressors, the errors have equal variance and are uncorrelated across observations. The Gauss Markov theorem says that ordinary least squares has the smallest conditional variance in this class for each coefficient. The initials of best linear unbiased estimator spell the word blue.

The result does not compare every conceivable biased or nonlinear procedure, and it does not establish the causal validity of the coefficient. With unequal error variances, OLS can remain unbiased while losing this efficiency guarantee. The appropriate response depends on whether we want a covariance correction or have a credible variance model for weighting. A smaller reported standard error does not by itself validate either choice.

BLUE: best linear unbiased estimator under the stated mean, rank and covariance assumptions.

“Best” means minimum conditional variance within the linear unbiased class.

Normality is not needed for this theorem.

## Worked example · Which variation is left?

**Class slide 13**  Return to the two residual axes. For one district, subtract what income alone predicts.

A district has 24 students per teacher and a score of 648. Separate regressions on income predict 22 students per teacher and 650 points.

Where does this district sit after removing the linear association with income?

First subtract what income predicts from each observation. This district has two more students per teacher and scores two points lower than income predicts.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=04&slide=8&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  How could we apply the two subtractions to wages and schooling?
