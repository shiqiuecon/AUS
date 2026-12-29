# 12. Time series: serial correlation and diagnostics

Distinguish residual dependence from a missing part of the mean equation.

## Full class

### 01. Why can the same estimate have different uncertainty?

Monthly observations may share information. The uncertainty calculation must account for this dependence.

Return to California's 108 monthly accident counts. Suppose road conditions or enforcement stay unusual for several months. After we account for the recorded variables, the errors in adjacent months may still move together. We call correlation between errors at different dates serial correlation.

A standard error estimates how much the coefficient would move across comparable samples. Treating each month as independent can give a misleading answer if months share shocks. In this lesson, keep the accident equation in view. We will plot its residuals, check their timing and decide whether to revise the mean equation or the uncertainty calculation. The next lesson compares three standard errors for the same fit.

**Practice:** Name a factor that might affect accidents for several consecutive months but is not fully measured in the dataset.

**Explanation:** A lasting change in road conditions, enforcement or reporting could affect several months. Such a shared influence can make the unexplained parts of their accident totals related.

### 02. When do repeated months add little information?

An accident study records 24 months. Road repairs affect traffic for several consecutive months.

Compare 24 independent disruptions with four long disruptions, each affecting six months.

What might go wrong if the analysis treats every monthly disturbance as independent?

**Solution**

Several errors may reflect one disruption. The number of rows can overstate the amount of independent information. The consequence for a slope also depends on when the regressor changed.

### 03. Define the monthly accident model

State the outcome, law indicators, calendar controls and error term.

We keep the monthly accident equation from Meeting 10 fixed. A is total accidents and log A its logged outcome. B and S indicate the seat-belt and speed-law states. Uppercase U is unemployment. W is the recorded weekend measure we checked in Week Ten. Each included predictor has its own coefficient, and lowercase u is the remaining error. Keeping uppercase unemployment U distinct from lowercase error u matters in both the equation and the timing argument.

The trend term uses the monthly index t. The calendar indicators are written D subscript m t here, with gamma subscript m giving each month's shift relative to January. The sum contains eleven indicators because the intercept already represents January. We compare uncertainty procedures for this unchanged equation and sample, so a change in the standard error can be attributed to the covariance calculation rather than a new fitted comparison.

\(\log(A_t)=a+bB_t+cS_t+dU_t+fW_t+gt+\sum_{m=2}^{12}\gamma_mD_{mt}+u_t\)

\(B,S\) mark the two laws. \(U\) is unemployment and \(W\) is the file’s weekend measure.

\(D_{mt}\) indicates the month and \(u_t\) is the error.

### 04. Separate the outcome pattern from the error pattern

Serial correlation concerns errors across dates, after specifying the model.

The raw accident graph shows the outcome before we account for its predictors. A pattern that repeats at the same part of each year is seasonality. A gradual movement across the years is a trend. The month indicators and time trend in our equation are intended to describe such patterns, so a pattern in the raw outcome is not automatically a problem in the remaining error.

We call the model's average outcome at given regressor values its conditional mean. 'Conditional' means that we specify the values of the explanatory variables when making the comparison. If the conditional-mean model is appropriate, its error averages to zero at those values. Serial correlation means that errors at different dates are correlated: for example, a positive error in one month tends to be followed by a positive error. Autocorrelation is another name for correlation across time within a series.

This distinction tells us what to examine next. First allow the model to account for trend, seasonality and the observed controls. Then inspect the residuals, the observed outcomes minus their fitted values. A seasonal accident series may have little residual dependence after this adjustment. Equally, a fairly stable accident series can leave related residuals. We need the residual graph to see what the fitted model has left unexplained.

**Practice:** Does a seasonal accident plot prove that the errors in a seasonally adjusted regression are serially correlated?

**Explanation:** No. Outcome seasonality can be explained by the included month effects. Residual dependence must be assessed after fitting the specified mean model.

### 05. What should be on a residual plot?

A monthly model includes a trend, policy indicators, unemployment and calendar controls.

Place months on the horizontal axis. Use observed log accidents minus the fitted log value on the vertical axis.

What would three positive points in a row tell you?

**Solution**

The equation underpredicted the logged outcome in those months. A run is a reason to inspect timing, possible events and dependence. A short run can also occur by chance.

### 06. Follow the residual path

Look for consecutive residuals with the same sign. The appendix pairs each one with the previous month.

Each point now shows a residual from the fitted log-accident regression. A positive residual means more log accidents than the model predicts for that month. A negative one means fewer. Reveal the sequence gradually. Do several months remain on the same side of zero? Such a run is a visual sign that nearby residuals may be related.

Residuals help us study the errors, but they are not the errors themselves. We calculate residuals after estimating the model. The population errors are unobserved. A short sequence can also show runs by chance. We will therefore use the graph to understand the concern and later use a formal test to assess it under stated assumptions.

Why would a run matter for uncertainty? Suppose one unrecorded disruption affects four consecutive months. Those observations partly repeat information about the same disruption. They need not provide as much new information as four independent disruptions. The effect on a coefficient's SE depends on which months help estimate that coefficient and how their errors are related. To see the relation more directly, we will compare each residual with the preceding month's residual.

### 07. Compute the adjacent products

Take residuals \((-2,-1,1,2)\) in chronological order.

Multiply each residual after the first by its predecessor.

Sum the products. What would sorting the observations by outcome destroy?

Month | 1 | 2 | 3 | 4
--- | --- | --- | --- | ---
Residual | −2 | −1 | 1 | 2
Adjacent product | — | ? | ? | ?

**Solution**

Month | 1 | 2 | 3 | 4
--- | --- | --- | --- | ---
Residual | −2 | −1 | 1 | 2
Adjacent product | — | 2 | −1 | 2

The products are \(2,-1,2\) and their sum is 3. Reordering changes the neighbours and therefore the diagnostic even if the residual sum of squares stays fixed.

### 08. Compare one month with the previous month

Put the previous month's residual on the horizontal axis.

A lag is a value from an earlier date. A lag-one residual is the previous month's residual, written eₜ₋₁. In this lag plot, the horizontal axis shows eₜ₋₁ and the vertical axis shows the current residual eₜ. Each dot therefore represents two neighboring months, rather than an outcome and a policy variable.

Consider a dot in the upper-right part of the graph. Both residuals are positive: a month with more accidents than predicted followed another such month. In the lower-left part, both are negative. A tendency for dots to occupy those two regions suggests positive lag-one association. Positive means the values tend to have the same direction relative to their averages, not that both values must always be above zero.

There are 107 pairs because the first of our 108 residuals has no observed predecessor. The graph does not estimate the law's effect. It studies the pattern left after the accident regression. We can make that pattern easier to understand with a constructed process in which we choose how strongly one error carries into the next.

**Practice:** Why are there 107 residual pairs? What does a point in the upper-right region mean?

**Explanation:** The first residual has no observed predecessor. An upper-right point is a month with a positive residual preceded by another month with a positive residual.

### 09. Compare the same four values in another order

Use the same numbers in the order \((-2,2,-1,1)\).

Calculate the three adjacent products again. The sum of squared errors is still 10.

Which sequence looks more likely to alternate signs?

Month | 1 | 2 | 3 | 4
--- | --- | --- | --- | ---
Residual | −2 | 2 | −1 | 1
Adjacent product | — | ? | ? | ?

**Solution**

Month | 1 | 2 | 3 | 4
--- | --- | --- | --- | ---
Residual | −2 | 2 | −1 | 1
Adjacent product | — | −4 | −2 | −1

The products are \(-4,-2,-1\), summing to \(-7\). The second sequence alternates throughout. A fit statistic based on squares alone misses this pattern.

### 10. See how an error can carry into the next month

Week 11 used the previous outcome \(Y_{t-1}\). Here it is the previous error \(u_{t-1}\) that carries forward.

Suppose part of last month's error carries over into this month. Multiply last month's error by the Greek letter rho. Then add a new shock, epsilon. The sum is this month's error. We call this a first order autoregressive process, or A R one. First order means that only the previous error enters directly. The new shock is an innovation because we cannot predict it from the past.

For this illustration, the innovations are independent and average to zero. If \(\rho\)=0.6 and last month's error is two, the part carried into this month is 1.2 before adding the new innovation. A positive \(\rho\) produces persistence: effects remain for several periods. A negative \(\rho\) tends to produce alternating signs. With |\(\rho\)|<1, meaning rho is between −1 and 1, an initial disturbance fades over time rather than growing on its own.

Start with an error of two. Carry sixty percent forward to get one point two. Now add a shock of minus one point five. This month's error becomes minus zero point three. With no further shock, next month's error is minus zero point one eight.

Move the control while keeping the same innovation draws. The graph is a simulation, data generated by a specified rule, rather than an estimated traffic-error process. It uses a burn-in: the first 300 generated periods are discarded so the starting value has little effect on the displayed path. Keeping the new shocks fixed helps us isolate what changing \(\rho\) does. The graph's vertical range adjusts to keep the path visible, so check the axis values as well as the shape.

\(u_t=\rho u_{t-1}+\varepsilon_t\)

\(\rho\) measures persistence. The new error \(\varepsilon_t\) is unpredictable from the past.

### 11. How long would a one-month disruption last?

The error follows \(u_t=0.7u_{t-1}+e_t\) and the new shocks have mean zero given the past.

This month’s error is 10. No other disturbances enter the forecast.

Predict the error one, two and three months ahead.

**Solution**

The forecasts are 7, 4.9 and 3.43. These are forecasts conditional on the current error. New surprises make actual future errors different.

### 12. What if the carry-over coefficient is negative?

Keep the initial error of 10 but use persistence \(-0.7\).

Trace the expected error for the same three months.

What pattern should we seek on the time plot?

**Solution**

The values are \(-7,4.9,-3.43\). They alternate in sign as their size falls. A search only for runs of the same sign can miss negative dependence.

### 13. Separate the comparison, model and uncertainty

Related errors do not, by themselves, tell us whether the coefficient is valid.

Read the three questions in order. First ask about the comparison. Does the policy variable move with an unobserved cause of accidents? That is a threat to exogeneity, the required restriction between the regressors and the error. Strict exogeneity asks for a mean-zero error at each date given the regressor values at all observed dates, including future ones.

Second ask about the mean model. Can earlier information still help predict accidents after we use the included variables? If so, investigate the missing part of the equation. Adding a justified lag can change the estimated comparison.

Third ask about uncertainty. Follow the arrows between disturbances in the diagram. Even when the regressors satisfy strict exogeneity, the errors can be related across months. Under the stated mean and rank conditions, OLS can still be unbiased. Its usual variance formula may miss the cross-month terms. The next slide shows these terms in a simple average before we return to regression.

Strict exogeneity here means zero average error at each date given the full regressor path.

Mean model: which variables predict the outcome?

SE calculation: how much uncertainty remains?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=12&mode=class&page=13&v=04f661a89d85). Trace the paths and explain why each one is open or blocked.

### 14. Which part of the analysis is threatened?

Suppose the entire regressor path gives no information about the conditional mean of any error. Errors remain correlated across months.

At fixed regressors the estimation error is a weighted sum of these errors.

Does correlation alone make its conditional mean nonzero?

**Solution**

No. Zero conditional means keep the slope conditionally unbiased when the columns identify it. Serial covariance enters its variance. Consistency requires separate conditions on long-run averages.

### 15. Why dependence changes uncertainty

Each of the two errors has variance one. How precise is their average when they move together?

Start with the average of n errors. To get its variance, first add the individual error variances. Then add twice the covariance for each pair of different dates. The condition s less than t counts each pair once. Finally divide by n squared, because the average divides the sum by n.

A variance measures how much one error varies around its mean. A covariance measures how two errors move together around their means. Take two errors with variance one each. With zero covariance, the variance of their average is two divided by four, or 0.5. With covariance 0.5, add twice 0.5 to the numerator. The variance becomes three divided by four, or 0.75.

At the limit, imagine recording the very same error twice. Its covariance with itself is one. Averaging the two copies leaves the variance at one. We gained no information.

A regression coefficient also combines errors, using weights determined by its regressors. The example shows why cross-date covariance matters in that weighted calculation. An unequal-variance adjustment handles different individual variances. We need another calculation to allow for cross-date terms.

\(\operatorname{Var}(\overline u)=\dfrac{\sum_t\operatorname{Var}(u_t)+2\sum_{s<t}\operatorname{Cov}(u_s,u_t)}{n^2}\)

Variance measures spread. Covariance measures how two errors move together.

Zero covariance
\(\operatorname{Var}(\bar u)=\dfrac{1+1+2(0)}{4}=0.5\)

Covariance of 0.5
\(\operatorname{Var}(\bar u)=\dfrac{1+1+2(0.5)}{4}=0.75\)

### 16. How much does a second month help?

Take two monthly errors, \(u_1\) and \(u_2\), each with variance 1. Their covariance is 0.5.

Imagine averaging two monthly errors with the same variance.

When the errors tend to have the same sign, their sum varies more than independence would suggest.

Dividing by two reduces the spread, but the usual calculation still misses the covariance.

The average is \((u_1+u_2)/2\).

The sum has variance \(1+1+2(0.5)=3\).

The average has variance \(3/4\), compared with \(1/2\) under independence.

### 17. Why does the covariance appear twice?

Write the square of the sum of three mean-zero errors.

There are three squares and twice each of \(u_1u_2\), \(u_1u_3\) and \(u_2u_3\).

Each variance is 1. Adjacent covariance is 0.4 and the other covariance is zero. Find the variance of the average.

**Solution**

The sum has variance \(3+2(0.4+0+0.4)=4.6\). Dividing the sum by three gives variance \(4.6/9\), above \(1/3\).

### 18. Serial covariance enters the variance through cross-date terms

Use the centred values \(a_t\) inside the brackets. The factor \(1/S^2\) outside accounts for both weights’ denominators.

In simple regression, centre the regressor by subtracting its sample average. Call the result a at each date, and call the sum of its squared values S. The slope's estimation error is the sum of a times u divided by S. Thus each date's error enters the estimated slope with weight a divided by S.

The displayed variance has two parts. Inside the brackets, multiply each variance by its squared centred input. For each pair, add twice their covariance times the two centred inputs. Divide the entire sum by S squared just once. This is the variance-of-a-sum calculation from the preceding slide with unequal regression weights.

A positive covariance between errors does not necessarily increase every slope's variance. Two dates can have regressor weights with opposite signs, making their cross-product negative. The signs and time pattern of the weights matter alongside error persistence. An appropriate covariance estimate represents both features rather than applying one common inflation factor to every coefficient.

Let \(a_t=X_t-\overline X\), \(S=\sum_t a_t^2\).

\(\operatorname{Var}(b_1\mid X)=S^{-2}[\sum_t a_t^2\operatorname{Var}(u_t\mid X)+2\sum_{t<s}a_ta_s\operatorname{Cov}(u_t,u_s\mid X)]\).

Both regressor weights and cross-date error covariance affect precision.

### 19. Can positive dependence reduce uncertainty?

Now estimate a change using \(u_2-u_1\). Each variance is 1 and the covariance is 0.5.

The two weights are opposite in sign. Expand the square of the difference.

Compare the variance with the value under independence.

**Solution**

The variance is \(1+1-2(0.5)=1\), below the independence value of 2. A common shock cancels in a difference but reinforces an average.

### 20. Why does the policy path matter?

Centred policy values in four months are \((-1,-1,1,1)\). Another design gives \((-1,1,-1,1)\).

Suppose only adjacent errors are correlated and each adjacent covariance is positive and equal. Compare the sums of adjacent input products.

Which design has a positive cross-date contribution to slope variance?

**Solution**

The sums are \(1-1+1=1\) and \(-1-1-1=-3\). The first gives a positive contribution. Equal input sums of squares do not imply equal precision.

### 21. Check whether past information is still missing

Dynamic completeness concerns whether the model uses the relevant past information.

Suppose the residuals stay positive for several months. Ask what could have raised accidents for that long and which earlier observations might help explain it. For example, earlier travel conditions might predict current accidents even after controlling for current unemployment and the calendar. That would challenge dynamic completeness for the information we could have used.

If the timing and the economic story support a lag, fit the revised equation and compare residuals on a common sample. The first dates can drop out when a lag is added. Record that change so you can separate a new equation from a new sample.

Adding information to the mean and estimating uncertainty for the remaining dependence address different parts of the model. The residual plot gives evidence about what to investigate. Use the policy question to decide whether the revised comparison still answers it.

Dynamic completeness: additional relevant past information does not improve the model's conditional mean

Adding a lag changes the fitted equation and may change the sample

HAC addresses uncertainty from dependence that remains

### 22. When is yesterday’s outcome a valid input?

Let \(Y_t=a+bY_{t-1}+e_t\). Assume \(E[e_t\mid Y_{t-1},Y_{t-2},\ldots]=0\).

Multiply by \(Y_{t-1}\) and average, assuming finite moments.

Which orthogonality condition follows? Does it imply strict exogeneity?

**Solution**

We obtain \(E[Y_{t-1}e_t]=0\). Today’s error still enters today’s outcome, which is a future regressor. Strict exogeneity generally fails.

### 23. When does yesterday’s outcome carry the current error?

Suppose instead \(u_t=\rho u_{t-1}+e_t\) with an innovation independent of past outcomes. The fitted equation uses \(Y_{t-1}\).

The previous outcome contains \(u_{t-1}\).

Express the covariance between \(Y_{t-1}\) and \(u_t\) using the earlier error.

**Solution**

It equals \(\rho\operatorname{Cov}(Y_{t-1},u_{t-1})\), generally nonzero. Correcting the standard errors cannot restore the missing orthogonality.

### 24. Choose the response that matches the problem

Adding lags, Newey–West and Prais–Winsten change different parts of the analysis.

Keep the mean equation and uncertainty calculation separate. Adding a lagged predictor changes what the regression uses to explain accidents. It can change coefficients, interpretation and sample size. Applying Newey–West to an unchanged equation and sample keeps the OLS coefficients while changing the estimated covariance and hence standard errors.

If a credible model describes how errors persist, another possibility is to transform the equation using that model. The next meeting derives Prais–Winsten, a transformation for an AR(1) error process, before examining its output. We do not need that method to complete today's comparison. Our task here is to decide whether remaining dependence changes uncertainty, signals missing mean dynamics, or accompanies an invalid policy comparison.

Missing mean dynamics → reconsider the equation.

Valid mean model with suitable remaining dependence → justify covariance estimation.

A structured error transformation is developed in the next meeting.

### 25. What would a richer mean equation look like?

Suppose the actual equation is \(Y_t=a+bX_t+u_t\) with \(u_t=\rho u_{t-1}+e_t\).

Substitute \(u_{t-1}=Y_{t-1}-a-bX_{t-1}\).

Collect the constant, current input and two lagged variables.

**Solution**

\(Y_t=a(1-\rho)+bX_t+\rho Y_{t-1}-\rho bX_{t-1}+e_t\). Adding only the lagged outcome misses the lagged input implied by this model.

### 26. Durbin–Watson is a residual-difference statistic

\(\widehat\rho_1\) measures how adjacent residuals move together. A value near zero puts the Durbin–Watson approximation near two.

The Durbin Watson statistic compares changes in residuals with the size of the residuals themselves. Square the change between each pair of adjacent months and add those squares. Divide by the sum of squared residuals. For an approximation, first subtract the lag one residual correlation from one. Then double the result. For example, a correlation of zero point four gives twice zero point six, or one point two.

Keep the same six residuals, three positive ones and three negative ones. Group the signs together. One jump contributes four to the numerator. Rearrange them to get three jumps, and the statistic reaches two. Alternate the signs, and five jumps push it above three.

Values below two suggest positive adjacent residual association and values above two suggest negative association. The exact testing rule has additional conditions and depends on the design. It is not a generic rule that any value different from two proves misspecification. A lagged dependent regressor complicates the classical DW setting. We therefore use the more explicit auxiliary-regression formulation of the Breusch–Godfrey test for a chosen set of residual lags.

\(DW=\dfrac{\sum_{t=2}^T(\widehat u_t-\widehat u_{t-1})^2}{\sum_{t=1}^T\widehat u_t^2}\approx2(1-\widehat\rho_1)\).

Define the model and testing assumptions before turning a descriptive statistic into a decision.

### 27. Calculate Durbin–Watson for a smooth sequence

For \((-2,-1,1,2)\) the successive changes are 1, 2 and 1.

Add their squares and divide by the residual sum of squares.

Repeat for \((-2,2,-1,1)\). Which sequence gives the larger statistic?

Sequence | Squared changes | Denominator | Statistic
--- | --- | --- | ---
Smooth | ? | 10 | ?
Alternating | ? | 10 | ?

**Solution**

Sequence | Squared changes | Denominator | Statistic
--- | --- | --- | ---
Smooth | 6 | 10 | 0.6
Alternating | 29 | 10 | 2.9

The first gives \(6/10=0.6\). The second gives \((16+9+4)/10=2.9\). Large changes between neighbours increase the statistic.

### 28. Why is the shortcut only approximate?

Let \(S\) be the residual sum of squares and \(C\) the sum of adjacent residual products.

Expand the squared differences. The first and last squared residuals appear only once.

Write the exact expression using the two endpoints.

**Solution**

\(DW=2-2C/S-(\widehat u_1^2+\widehat u_T^2)/S\). The endpoints matter in short series. A value near two is a descriptive clue and misses dependence at longer lags.

### 29. How can a monthly pattern escape a one-lag check?

Suppose \(u_t=e_t+0.6e_{t-12}\) where the monthly innovations are independent and identically distributed with finite positive variance.

Compare the shock dates shared at lags one and twelve.

Which diagnostic would you add to the report?

**Solution**

Adjacent errors share no innovation. Errors twelve months apart share one. Examine the residual correlation at lag twelve and a justified set of monthly lags.

### 30. A Breusch–Godfrey test keeps the original regressors in its auxiliary model

As in Week 6, the Lagrange multiplier (LM) test uses an auxiliary fit. \(v_t\) is its unexplained remainder.

Fit the accident equation and save the residuals. Predict the current residual using the original inputs and earlier residuals. The letter q tells us how many past months to include. For example, if q equals two, include the residuals from the previous two months. Read X prime gamma as a weighted sum. Multiply each original input by its supporting coefficient and add the products.

The null says that the coefficients on all those earlier residuals are zero. The conventional large sample test multiplies the supporting regression's R squared by its sample size. Under the stated conditions the reference is chi squared with q degrees of freedom.

When reporting the test, give the lag order and explain how the initial dates were handled. A rejection tells us that past residuals help predict the current one. Our next step depends on the question we are trying to answer.

\(\widehat u_t=X_t^\prime\gamma+\sum_{j=1}^q\rho_j\widehat u_{t-j}+v_t\).

Under \(H_0\colon \rho_1=\cdots=\rho_q=0\), the conventional LM test uses a large-sample \(\chi_q^2\) reference distribution.

\(X_t^\prime\gamma\) combines the original inputs with auxiliary coefficients. The usual reference needs a valid mean model, constant error variance and regular large-sample conditions.

### 31. Construct the diagnostic regression

Start from a static equation with constant, unemployment and a policy indicator. Test residual dependence up to two months.

Save the residuals in date order. Form one-month and two-month lags.

List every input to the auxiliary regression. Which coefficients are tested?

**Solution**

Regress the current residual on a constant, unemployment, the policy indicator and both residual lags. Test the two lag coefficients jointly. Retaining the original inputs matters.

### 32. Calculate a two-lag test

Under the usual null conditions, suppose the auxiliary fit uses 100 observations and \(R^2=0.072\).

Compute the statistic using the number of observations actually used. Compare with 5.991 for two restrictions.

Can you identify which lag is responsible?

**Solution**

The statistic is 7.2. The joint test rejects at five percent. It does not tell us that both lags are individually important or which economic mechanism was missed.

### 33. Why can software and a hand calculation differ?

One auxiliary fit drops the first two dates because earlier residuals are unavailable. A second fills unavailable initial residual lags with zero.

Compare the number of rows and the columns used before comparing statistics.

Could changing just the multiplier reconcile the calculations?

**Solution**

The auxiliary regression itself changes, so its fit measure may change too. Match the initial observations, original regressors and lag order to reproduce software output.

### 34. Read the serial-correlation diagnostic

Breusch–Godfrey tests a stated no-serial-correlation null.

The Breusch–Godfrey diagnostic asks whether earlier residuals help explain the current residual after the original regressors are included. Its supporting regression adds the requested residual lags and tests their coefficients jointly. Under the null, these extra lag coefficients are zero. A rejection gives evidence against that no-serial-correlation condition for the fitted specification.

The output calls this an LM, or Lagrange multiplier, test. Its large-sample statistic uses a chi-square reference: a distribution obtained by adding squares of independent standard-normal variables. Here the degrees of freedom equal the number of residual-lag restrictions, one or four. The label lags(p) gives the lag order. This p is not a p-value. Prob greater than chi-square reports the tail probability under the null approximation. The small reported p-values support investigating dependence. They neither establish an exact AR(1) process nor diagnose policy endogeneity by themselves.

Supporting regression: current residual on original regressors and earlier residuals.

Null: added residual-lag coefficients are jointly zero.

Chi-square reference degrees of freedom: number of tested lag restrictions.

Stata’s test regression uses zeros for lagged residuals before the observed sample starts.

```text
. estimates restore conventional
(results conventional are active now)

. estat bgodfrey, lags(1 4)

Breusch–Godfrey LM test for autocorrelation
---------------------------------------------------------------------------
    lags(p)  |          chi2               df                 Prob > chi2
-------------+-------------------------------------------------------------
       1     |         13.010               1                   0.0003
       4     |         16.907               4                   0.0020
---------------------------------------------------------------------------
                        H0: no serial correlation
```

### 35. What would you investigate after a rejection?

The accident regression contains calendar indicators but still shows residual dependence.

List one omitted mean mechanism and one disturbance process that could each produce the result.

Design a check that separates their predictions as far as the available data allow.

**Solution**

Compare a plausible lagged traffic response on common dates and recheck residuals. A persistent unmeasured disruption could also matter. The test alone cannot choose a structural explanation.

### 36. Reproduce and interpret dated residual diagnostics

Record the residual pattern and the formal test results separately.

Reproduce the static accident model. Record the Durbin Watson statistic and the Breusch Godfrey tests for one and four months. What do they tell us about the residuals?

Now consider three jobs. Forecast this month's accidents using information through last month. Estimate a static slope when only the errors are dependent. Assess the effect of a law adopted in response to a hidden risk. For each, write the target and your first action.

Finally test the eleven month indicators together. Keep all one hundred and eight months and use a four month covariance window. Does the earlier seasonal conclusion survive?

[Choose a remedy](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=12&mode=class&page=36&v=04f661a89d85). Give the target and available information first. Which action follows?

[Practice Q12.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=12&q=12.1)

**Practice:** Report the monthly residual tests. Decide separately how to improve a one-step forecast, estimate a valid static slope with dependent errors and evaluate a law responding to hidden risk. Retest all eleven month indicators on 108 months with a four-month window.

### 37. Reproduce and interpret dated residual diagnostics: explanation

Seasonal test on 108 months. F(11, 91) falls from 10.29 to 7.58 with a four-month covariance window. Both reject at 5%.

The Durbin Watson statistic is about one point two. The one month test asks whether the previous residual helps predict this one. The test statistic is about thirteen. The four month test checks four coefficients together and gives about sixteen point nine. Both p values are below five percent. We reject the null of no serial correlation at each of these orders. Those results alone cannot tell us what to change.

For a forecast, include useful information available by last month. For a static slope, the error may average to zero given the input history even when errors move together. Keep that equation and adjust uncertainty for dependence. If policy responds to a hidden cause of accidents, find a more credible comparison first.

The seasonal test gives an F statistic of seven point five eight with the four month window. We still reject the joint seasonal null.

Durbin–Watson: \(1.200475\), a descriptive residual check here.

BG(1): \(H_0:\rho_1=0\). \(\chi^2=13.010\), \(p=0.0003\).

BG(4): \(H_0:\rho_1=\cdots=\rho_4=0\). \(\chi^2=16.907\), \(p=0.0020\).

Name the goal first. Forecast from available history, report a static slope or identify a change caused by policy.

[Choose a remedy](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=12&mode=class&page=37&v=04f661a89d85). First identify the source of the problem.

### 38. How would a residual check change for a forecast?

A team must forecast one month ahead. A second team describes a conditional policy association using the same months.

Both find that recent residuals predict later residuals.

What should each team reconsider before reporting results?

**Solution**

The forecast team should test whether available past information improves future predictions. The policy team must check its identifying assumptions and use inference that addresses remaining dependence.

### 39. What an SE adjustment cannot repair

If rising risk prompted the law, changing the standard error cannot explain why officials acted.

Suppose officials introduce a law because they expect accidents to rise. If we cannot observe the risk they saw, it enters the error and helps explain when the law began. That is endogeneity. Changing the standard error leaves this problem in place.

A related problem can arise after adding last month's outcome to the equation. It contains the influence of last month's error. If that error is related to this month's error, the lagged outcome may also be related to the current error. OLS can then be inconsistent: collecting more months does not necessarily make it approach the target coefficient. A different SE formula cannot remove that regressor–error relation.

Check the comparison and the mean model before relying on an uncertainty adjustment. If the remaining concern is error dependence under a valid coefficient model, HAC may address it. If an included variable is related to the error, reconsider the model or the source of the comparison. Apply that sequence next when the question concerns inflation at a future date.

A risk that officials observed and the analyst missed can link the law indicator to the error.

Check the mean model and the policy comparison first. Then choose a standard error that allows for dependence across months.

**Practice:** A lagged outcome is correlated with the current error. What does an HAC option change, and what does it leave?

**Explanation:** It changes the estimated covariance around the fitted coefficients. It leaves the regressor–error correlation and potential coefficient inconsistency in place.

### 40. Choose an action that addresses the actual problem

Connect the observed concern to the model, comparison or uncertainty calculation.

We have seen several reasons why a regression result might need attention. Choose the next action by naming which problem is present. If the mean equation is appropriate but its errors remain related across nearby dates, a justified HAC calculation can address uncertainty. If relevant past information still predicts the outcome, reconsider whether the mean equation needs that information.

If a regressor is related to the current error, changing the SE method cannot remove that relation. For example, officials might adopt a law because they anticipate an unrecorded rise in accident risk. This is a problem with the policy comparison, even if the residual dependence is also handled carefully. The study needs a reason why its policy variation can separate the law's effect from that changing risk.

Try making a recommendation in three steps. Name the problem, choose a response and state the assumption behind it. For example, suppose the mean model is valid but nearby errors are correlated. We could change how we estimate uncertainty if dependence weakens sufficiently with distance. That would still leave us needing evidence about why the law changed. Now write your own recommendation for the accident study.

**Practice:** A policy indicator responds to unobserved accident risk. Is the first remedy a longer HAC window?

**Explanation:** No. The named problem is policy endogeneity. A longer HAC window changes uncertainty estimates but does not create an exogenous policy comparison. Address the design or identify a defensible source of policy variation.

### 41. Write a decision rule for future analyses

An analyst proposes adding lags until every residual test has a large p-value.

Name a lag choice justified by the calendar. Specify an evaluation period before trying alternatives.

What evidence would justify retaining a new term?

**Solution**

A term should capture a defensible mechanism or improve a predeclared forecast comparison, with residual checks as supporting evidence. Repeated test searches obscure the meaning of the final p-value.

## Appendix

Further examples, practice and technical derivations for study after class.

### 42. Apply the reasoning to quarterly inflation

Define the economic shock and time horizon before interpreting a future response.

Consider an unexpected rise in production costs, such as a disruption to oil supply. Ask how it relates to inflation one year later. Inflation is the rate at which the general price level rises. In quarterly data, a year is four observation periods, so the horizon is four.

A local projection fits a separate regression for each horizon. For horizon four, use inflation four quarters later as the outcome and today's measured cost shock as a regressor. State which information you hold fixed. Whether the slope describes a causal response depends on how the shock is measured and what else affects future inflation.

Neighbouring starting dates can share some future shocks in their errors. That is why we may use a covariance estimate that accounts for dependence. A H A C lag of twelve here reaches twelve quarters, or three years. In monthly data the same number would mean one year. Report both the frequency and the lag choice.

Inflation: rate of increase in the general price level

Quarterly h = 4: the outcome one year ahead

Local projection: a separate future-outcome regression for each horizon

HAC lag 12 in quarterly data: a three-year covariance window

## Worked example · Do two months give two independent signals?

Two monthly errors each have variance 1. We want the variance of their average. Covariance measures how the two errors move together.

If covariance rises from zero to 0.5, does the average become more precise?

When adjacent errors tend to move together, averaging them cancels less noise. The variance of the average rises from one half to three quarters.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=12&slide=6&v=04f661a89d85&study=d4982f7d7137#example)
