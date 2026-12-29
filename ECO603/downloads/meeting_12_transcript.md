# 12. Time series: serial correlation and diagnostics

Distinguish residual dependence from a missing part of the mean equation.

## Full class

### 01. Why can the same estimate have different uncertainty?

> **Week 11**  We used earlier accidents to predict later ones. Did we leave anything predictable in the errors?  
> **Next**  How much independent information can 24 months of road repairs give us?  

Last week we traced a shock through the outcome. Now follow the part our model missed. Could one road closure leave several positive errors even after we account for the calendar?

Return to California's 108 monthly accident counts. Suppose road conditions or enforcement stay unusual for several months. After we account for the recorded variables, the errors in adjacent months may still move together. We call correlation between errors at different dates serial correlation.

A standard error estimates how much the coefficient would move across comparable samples. Treating each month as independent can give a misleading answer if months share shocks. In this lesson, keep the accident equation in view. We will plot its residuals, check their timing and decide whether to revise the mean equation or the uncertainty calculation. The next lesson compares three standard errors for the same fit.

**Practice:** Name a factor that might affect accidents for several consecutive months but is not fully measured in the dataset.

**Explanation:** A lasting change in road conditions, enforcement or reporting could affect several months. Such a shared influence can make the unexplained parts of their accident totals related.

### 02. When do repeated months add little information?

> **Previous**  One road disruption can affect several months of accident totals.  
> **Next**  Which factors does the monthly accident equation already account for?  

An accident study records 24 months. Road repairs affect traffic for several consecutive months.

Compare 24 independent disruptions with four long disruptions, each affecting six months.

What might go wrong if the analysis treats every monthly disturbance as independent?

**Solution**

Several errors may reflect one disruption. The number of rows can overstate the amount of independent information. The consequence for a slope also depends on when the regressor changed.

### 03. Define the monthly accident model

> **Previous**  Four long disruptions may account for many months of unusual traffic.  
> **Next**  Does a seasonal accident pattern mean that the errors are related?  

Return to the Week 10 model. This static equation leaves earlier accident counts out of the prediction. The month indicators compare each season with January. Do the remaining misses still move together?

We keep the monthly accident equation from Meeting 10 fixed. A is total accidents and log A its logged outcome. B and S indicate the seat-belt and speed-law states. Uppercase U is unemployment. W is the recorded weekend measure we checked in Week Ten. Each included predictor has its own coefficient, and lowercase u is the remaining error. Keeping uppercase unemployment U distinct from lowercase error u matters in both the equation and the timing argument.

The trend term uses the monthly index t. The calendar indicators are written D subscript m t here, with gamma subscript m giving each month's shift relative to January. The sum contains eleven indicators because the intercept already represents January. We compare uncertainty procedures for this unchanged equation and sample, so a change in the standard error can be attributed to the covariance calculation rather than a new fitted comparison.

\(\log(A_t)=a+bB_t+cS_t+dU_t+fW_t+gt+\sum_{m=2}^{12}\gamma_mD_{mt}+u_t\)

\(B,S\) mark the two laws. \(U\) is unemployment and \(W\) is the file’s weekend measure.

\(D_{mt}\) indicates the month and \(u_t\) is the error.

### 04. Separate the outcome pattern from the error pattern

> **Previous**  The model includes laws, unemployment, weekends, a trend, and month indicators.  
> **Next**  What does a run above zero on the residual plot mean?  

Serial correlation concerns errors across dates, after specifying the model.

The raw accident graph shows the outcome before we account for its predictors. A pattern that repeats at the same part of each year is seasonality. A gradual movement across the years is a trend. The month indicators and time trend in our equation are intended to describe such patterns, so a pattern in the raw outcome is not automatically a problem in the remaining error.

We call the model's average outcome at given regressor values its conditional mean. 'Conditional' means that we specify the values of the explanatory variables when making the comparison. If the conditional-mean model is appropriate, its error averages to zero at those values. Serial correlation means that errors at different dates are correlated: for example, a positive error in one month tends to be followed by a positive error. Autocorrelation is another name for correlation across time within a series.

This distinction tells us what to examine next. First allow the model to account for trend, seasonality and the observed controls. Then inspect the residuals, the observed outcomes minus their fitted values. A seasonal accident series may have little residual dependence after this adjustment. Equally, a fairly stable accident series can leave related residuals. We need the residual graph to see what the fitted model has left unexplained.

**Practice:** Does a seasonal accident plot prove that the errors in a seasonally adjusted regression are serially correlated?

**Explanation:** No. Outcome seasonality can be explained by the included month effects. Residual dependence must be assessed after fitting the specified mean model.

### 05. What should be on a residual plot?

> **Previous**  Month indicators can explain seasonality in the outcome.  
> **Next**  What can we learn by tracing the accident residuals in time order?  

A monthly model includes a trend, policy indicators, unemployment and calendar controls.

Place months on the horizontal axis. Use observed log accidents minus the fitted log value on the vertical axis.

What would three positive points in a row tell you?

**Solution**

The equation underpredicted the logged outcome in those months. A run is a reason to inspect timing, possible events and dependence. A short run can also occur by chance.

### 06. Follow the residual path

> **Previous**  A positive residual means log accidents exceeded the fitted value.  
> **Next**  How can we measure whether neighboring residuals share a sign?  

Look for runs above or below zero. A lag plot pairs each residual with the previous month’s residual.

Each point now shows a residual from the fitted log-accident regression. A positive residual means more log accidents than the model predicts for that month. A negative one means fewer. Reveal the sequence gradually. Do several months remain on the same side of zero? Such a run is a visual sign that nearby residuals may be related.

Residuals help us study the errors, but they are not the errors themselves. We calculate residuals after estimating the model. The population errors are unobserved. A short sequence can also show runs by chance. We will therefore use the graph to understand the concern and later use a formal test to assess it under stated assumptions.

Why would a run matter for uncertainty? Suppose one unrecorded disruption affects four consecutive months. Those observations partly repeat information about the same disruption. They need not provide as much new information as four independent disruptions. The effect on a coefficient's SE depends on which months help estimate that coefficient and how their errors are related. To see the relation more directly, we will compare each residual with the preceding month's residual.

**Practice:** Pause after a run of positive residuals. What do you know about the fit? What still needs a test?

**Explanation:** Actual log counts exceeded their predictions during the run. A short run can occur by chance. It does not by itself establish serial correlation.

### 07. Compute the adjacent products

> **Previous**  Runs suggest which dates to investigate, although short runs can occur by chance.  
> **Next**  What does each dot in a plot of neighboring residuals represent?  

Use four constructed residuals \((-2,-1,1,2)\) in time order to see how consecutive signs enter a calculation.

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

The products are \(2,-1,2\) and their sum is 3. Reordering changes the neighbors and therefore the diagnostic even if the residual sum of squares stays fixed.

### 08. Compare one month with the previous month

> **Previous**  The product of two neighboring residuals is positive when their signs match.  
> **Next**  How does rearranging the four residuals change their adjacent products?  

Each point is a pair of consecutive months. Read the earlier residual across and the current residual up. Use all 108 fitted months.

A lag is a value from an earlier date. A lag-one residual is the previous month's residual, written eₜ₋₁. In this lag plot, the horizontal axis shows eₜ₋₁ and the vertical axis shows the current residual eₜ. Each dot therefore represents two neighboring months, rather than an outcome and a policy variable.

Consider a dot in the upper-right part of the graph. Both residuals are positive: a month with more accidents than predicted followed another such month. In the lower-left part, both are negative. A tendency for dots to occupy those two regions suggests positive lag-one association. Positive means the values tend to have the same direction relative to their averages, not that both values must always be above zero.

There are 107 pairs because the first of our 108 residuals has no observed predecessor. The graph does not estimate the law's effect. It studies the pattern left after the accident regression. We can make that pattern easier to understand with a constructed process in which we choose how strongly one error carries into the next.

**Practice:** Why are there 107 residual pairs? What does a point in the upper-right region mean?

**Explanation:** The first residual has no observed predecessor. An upper-right point is a month with a positive residual preceded by another month with a positive residual.

### 09. Compare the same four values in another order

> **Previous**  The 108 monthly residuals give 107 pairs because the first has no predecessor.  
> **Next**  How much of last month’s error survives after a new shock arrives?  

Return to the four constructed residuals. Rearrange \((-2,-1,1,2)\) as \((-2,2,-1,1)\).

Calculate the three adjacent products again. The sum of squared residuals is still 10.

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

> **Previous**  Order changes the pattern of signs even when the sum of squares stays fixed.  
> **Next**  How far into the future can a disruption affect expected errors?  

In Week 11 the previous outcome \(Y_{t-1}\) carried forward. Now simulate a process in which the previous error \(u_{t-1}\) carries forward.

Suppose part of last month's error carries over into this month. Multiply last month's error by the Greek letter rho. Then add a new shock, epsilon. The sum is this month's error. We call this a first order autoregressive process, or A R one. First order means that only the previous error enters directly. The new shock is an innovation because we cannot predict it from the past.

For this illustration, the innovations are independent and average to zero. If \(\rho\)=0.6 and last month's error is two, the part carried into this month is 1.2 before adding the new innovation. A positive \(\rho\) produces persistence: effects remain for several periods. A negative \(\rho\) tends to produce alternating signs. With |\(\rho\)|<1, meaning rho is between −1 and 1, an initial disturbance fades over time rather than growing on its own.

Start with an error of two. Carry sixty percent forward to get one point two. Now add a shock of minus one point five. This month's error becomes minus zero point three. With no further shock, next month's error is minus zero point one eight.

Move the control while keeping the same innovation draws. The graph is a simulation, data generated by a specified rule, rather than an estimated traffic-error process. It uses a burn-in: the first 300 generated periods are discarded so the starting value has little effect on the displayed path. Keeping the new shocks fixed helps us isolate what changing \(\rho\) does. The graph's vertical range adjusts to keep the path visible, so check the axis values as well as the shape.

\(u_t=\rho u_{t-1}+\varepsilon_t\) With \(\rho=0.6\), a previous error of 10 contributes 6 to this month’s error before the new shock.

\(\rho\) measures persistence. The new error \(\varepsilon_t\) is unpredictable from the past.

### 11. How long would a one-month disruption last?

> **Previous**  This month’s error combines a predictable part with a new shock.  
> **Next**  What changes if the coefficient on last month’s error is negative?  

The error follows \(u_t=0.7u_{t-1}+e_t\) and the new shocks have mean zero given the past.

This month’s error is 10. No other disturbances enter the forecast.

Predict the error one, two and three months ahead.

**Solution**

The forecasts are 7, 4.9 and 3.43. These are forecasts conditional on the current error. New surprises make actual future errors different.

### 12. What if the carry-over coefficient is negative?

> **Previous**  At 70% persistence, an initial error of 10 predicts 3.43 three months later.  
> **Next**  Can the slope be unbiased even when errors move together?  

Keep the initial error of 10 but use persistence \(-0.7\).

Trace the expected error for the same three months.

What pattern should we seek on the time plot?

**Solution**

The values are \(-7,4.9,-3.43\). They alternate in sign as their size falls. A search only for runs of the same sign can miss negative dependence.

### 13. Separate the comparison, model and uncertainty

> **Previous**  A negative coefficient can make the expected errors alternate in sign.  
> **Next**  What keeps the slope unbiased when errors are correlated over time?  

Related errors do not, by themselves, tell us whether the coefficient is valid.

Read the three questions in order. First ask about the comparison. Does the policy variable move with an unobserved cause of accidents? That is a threat to exogeneity, the required restriction between the regressors and the error. Strict exogeneity asks for a mean-zero error at each date given the regressor values at all observed dates, including future ones.

Second ask about the mean model. Can earlier information still help predict accidents after we use the included variables? If so, investigate the missing part of the equation. Adding a justified lag can change the estimated comparison.

Third ask about uncertainty. Follow the arrows between disturbances in the diagram. Even when the regressors satisfy strict exogeneity, the errors can be related across months. Under the stated mean and rank conditions, OLS can still be unbiased. Its usual variance formula may miss the cross-month terms. To see what those terms do, start with an average of two observations. Then consider what changes when the observations have different weights.

Strict exogeneity here means zero average error at each date given the full regressor path.

Mean model: which variables predict the outcome?

SE calculation: how much uncertainty remains?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=12&mode=class&page=13&v=9f05888e8466). Trace the paths and explain why each one is open or blocked.

### 14. Which part of the analysis is threatened?

> **Previous**  The link between inputs and errors matters for bias.  
> **Next**  How does a shared shock affect the precision of a two-month average?  

Suppose the entire regressor path gives no information about the conditional mean of any error. Errors remain correlated across months.

At fixed regressors the estimation error is a weighted sum of these errors.

Does correlation alone make its conditional mean nonzero?

**Solution**

No. Zero conditional means keep the slope conditionally unbiased when the columns identify it. Serial covariance enters its variance. Consistency requires separate conditions on long-run averages.

### 15. Why dependence changes uncertainty

> **Previous**  With full rank, zero mean errors given all inputs keep the slope unbiased.  
> **Next**  Which covariance would give the two-month average a variance of 0.75?  

Each of two consecutive errors has variance one. When the first is high, the second also tends to be high. Does averaging remove as much noise as under independence?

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

> **Previous**  Positive covariance makes the average less precise than under independence.  
> **Next**  Why does each pair of months count twice in the variance?  

Check the calculation in reverse. Two monthly errors \(u_1\) and \(u_2\) each have variance 1. If their average has variance 0.75, what covariance would explain it?

Imagine averaging two monthly errors with the same variance.

When the errors tend to have the same sign, their sum varies more than independence would suggest.

Dividing by two reduces the spread, but the usual calculation still misses the covariance.

The average is \((u_1+u_2)/2\).

The sum has variance \(1+1+2(0.5)=3\).

The average has variance \(3/4\), compared with \(1/2\) under independence.

### 17. Why does the covariance appear twice?

> **Previous**  With unit variances and covariance 0.5, the mean has variance 0.75.  
> **Next**  Does averaging two months always cut the variance in half?  

Add a third month. Expand the square of the sum of the three mean-zero errors before dividing to form the average.

There are three squares and twice each of \(u_1u_2\), \(u_1u_3\) and \(u_2u_3\).

Each variance is 1. Adjacent covariance is 0.4 and the other covariance is zero. Find the variance of the average.

**Solution**

The sum has variance \(3+2(0.4+0+0.4)=4.6\). Dividing the sum by three gives variance \(4.6/9\), above \(1/3\).

### 18. How much new information did we gain?

> **Previous**  Expanding a squared sum gives two copies of each cross product.  
> **Next**  How does a regression slope weight the errors from different dates?  

Does averaging two months always cut the variance in half?

Imagine two monthly errors, each with variance four. If they are independent, the variance of their average is two. What if the second error always repeats the first? Averaging simply gives us the first error again. Its variance is four. The missing ingredient is how the errors move together, even when their individual variances stay the same.

Each monthly error has variance 4. If independent, their average has variance 2.

If the second error repeats the first exactly, their average is the first error.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=12&mode=class&page=18&v=9f05888e8466).

**Practice:** Under exact repetition, what is the variance of the two-month average?

**Explanation:** If \(u_2=u_1\), then \((u_1+u_2)/2=u_1\). Its variance is still 4. Perfect repetition is an extreme case.

### 19. Serial covariance enters the variance through cross-date terms

> **Previous**  Two equal monthly variances can produce very different uncertainty about the average.  
> **Next**  Why can a shared shock make a change easier to estimate?  

For a simple regression with an intercept, hold the whole input history \(X\) fixed. Set \(a_t=X_t-\bar X\) and \(S=\sum_t a_t^2>0\). Each slope weight is \(w_t=a_t/S\).

Positive dependence made a simple average less precise. Must it do the same to a regression slope?

Use the weights from Week Four. A month with an input below its sample mean gets a negative slope weight. A month above the mean gets a positive one. The slope error is the weighted sum of monthly errors.

Start with the contribution of each month separately. Square the weight and multiply by that month’s error variance. Then use last week’s rule for pairs. Multiply the covariance by both weights and count the pair twice.

Now compare a low input month with a high input month. The weights have opposite signs. A shared positive surprise can cancel in a difference even though it reinforces an average. What would change if the two inputs were both above their mean?

The slope error is a weighted sum. \(b_1-\beta_1=\sum_t w_t u_t\).

Add the individual variances and the contribution of every pair. \(\operatorname{Var}(b_1\mid X)=\sum_t w_t^2\operatorname{Var}(u_t\mid X)+2\sum_{t<s}w_tw_s\operatorname{Cov}(u_t,u_s\mid X)\).

For a positive covariance the pair adds variance when the weights have the same sign and subtracts variance when they have opposite signs.

**Practice:** With weights −1 and 1 and error covariance 0.5, what does this pair contribute beyond the two variance terms?

**Explanation:** The pair adds \(2(-1)(1)(0.5)=-1\). The full variance also includes both individual contributions.

### 20. Can positive dependence reduce uncertainty?

> **Previous**  The sign of each weight depends on whether the input is above or below its mean.  
> **Next**  How can the timing of policy changes affect precision?  

Now estimate a change using \(u_2-u_1\). Each variance is 1 and the covariance is 0.5.

The two weights are opposite in sign. Expand the square of the difference.

Compare the variance with the value under independence.

**Solution**

The variance is \(1+1-2(0.5)=1\), below the independence value of 2. A common shock cancels in a difference but reinforces an average.

### 21. Why does the policy path matter?

> **Previous**  Subtracting two observations cancels the part of a shock they share.  
> **Next**  What if past travel conditions still help predict accidents?  

Centered policy values in four months are \((-1,-1,1,1)\). Another design gives \((-1,1,-1,1)\).

Suppose only adjacent errors are correlated and each adjacent covariance is positive and equal. Compare the sums of adjacent input products.

Which design has a positive cross-date contribution to slope variance?

**Solution**

The sums are \(1-1+1=1\) and \(-1-1-1=-3\). The first gives a positive contribution. Equal input sums of squares do not imply equal precision.

### 22. Check whether past information is still missing

> **Previous**  Alternating policy values can give neighboring errors opposite weights.  
> **Next**  When is last month’s outcome uncorrelated with this month’s error?  

For a forecast, ask what the team knew at the time. For a slope, a heteroskedasticity and autocorrelation consistent (HAC) standard error can allow for unequal variances and dependence across dates.

Suppose the residuals stay positive for several months. Ask what could have raised accidents for that long and which earlier observations might help explain it. For example, earlier travel conditions might predict current accidents even after controlling for current unemployment and the calendar. That would challenge dynamic completeness for the information we could have used.

If the timing and the economic story support a lag, fit the revised equation and compare residuals on a common sample. The first dates can drop out when a lag is added. Record that change so you can separate a new equation from a new sample.

Adding information to the mean and estimating uncertainty for the remaining dependence address different parts of the model. The residual plot gives evidence about what to investigate. Use the policy question to decide whether the revised comparison still answers it.

Dynamic completeness: additional relevant past information does not improve the model's conditional mean

Adding a lag changes the fitted equation and may change the sample

HAC addresses uncertainty from dependence that remains

### 23. When is yesterday’s outcome a valid input?

> **Previous**  An omitted predictor may call for a change to the mean equation.  
> **Next**  How can persistent errors make last month’s outcome a problem?  

Let \(Y_t=a+bY_{t-1}+e_t\). Assume \(E[e_t\mid Y_{t-1},Y_{t-2},\ldots]=0\).

Multiply by \(Y_{t-1}\) and average, assuming finite moments.

Which orthogonality condition follows? Does it imply strict exogeneity?

**Solution**

We obtain \(E[Y_{t-1}e_t]=0\). Today’s error still enters today’s outcome, which is a future regressor. Strict exogeneity generally fails.

### 24. When does yesterday’s outcome carry the current error?

> **Previous**  An error with mean zero given past outcomes is uncorrelated with each of them.  
> **Next**  What would a forecast team and a policy team each investigate after four positive residuals?  

Keep the lagged outcome but change the error process. Let \(Y_t=a+bY_{t-1}+u_t\), with \(u_t=\rho u_{t-1}+e_t\). The innovation \(e_t\) is independent of past outcomes.

The previous outcome contains \(u_{t-1}\).

Express the covariance between \(Y_{t-1}\) and \(u_t\) using the earlier error.

**Solution**

It equals \(\rho\operatorname{Cov}(Y_{t-1},u_{t-1})\), generally nonzero. Correcting the standard errors cannot restore the missing orthogonality.

### 25. One accident pattern, three different decisions

> **Previous**  Last month’s outcome contains an error that may carry into this month.  
> **Next**  When should we change the equation or the way we estimate uncertainty?  

Four months in a row have more accidents than predicted. A lasting road closure could explain all four. What should the analyst do first?

Suppose the traffic model predicts too few accidents for four months in a row. A long road closure might explain all four misses. What should we do first? For a forecast, ask whether we knew about the closure in time. Try that information on later dates. For a slope based on a comparison we trust, account for the connection among the four months when measuring uncertainty. Now suppose the closure also prompted officials to change the safety rule. Why would that give us a different problem?

For a forecast, ask if the closure was known in time. Compare forecasts with and without that information on the same later dates.

For a slope with a credible comparison, allow for related errors when measuring uncertainty. But what if the closure also prompted a new safety rule?

**Practice:** Suppose the road closure both raised accidents and triggered the rule. Would allowing for correlation across months isolate the effect of the rule?

**Explanation:** No. The closure influences both the decision and the outcome. We need evidence about that link before giving the slope a causal interpretation.

### 26. Choose the response that matches the problem

> **Previous**  Missing predictors, dependence across dates and a common cause call for different responses.  
> **Next**  What lagged terms does a persistent error imply for this equation?  

Adding a lag changes the prediction rule. Newey–West changes estimated uncertainty. Prais–Winsten transforms the regression using a model for error persistence. Which problem did we diagnose?

Keep the mean equation and uncertainty calculation separate. Adding a lagged predictor changes what the regression uses to explain accidents. It can change coefficients, interpretation and sample size. Applying Newey–West to an unchanged equation and sample keeps the OLS coefficients while changing the estimated covariance and hence standard errors.

If a credible model describes how errors persist, another possibility is to transform the equation using that model. The next meeting derives Prais–Winsten, a transformation for an AR(1) error process, before examining its output. We do not need that method to complete today's comparison. Our task here is to decide whether remaining dependence changes uncertainty, signals missing mean dynamics, or accompanies an invalid policy comparison.

Missing mean dynamics → reconsider the equation.

Valid mean model with suitable remaining dependence → justify covariance estimation.

A structured error transformation is developed in the next meeting.

### 27. What would a richer mean equation look like?

> **Previous**  Newey–West leaves the fitted slope unchanged on the same sample.  
> **Next**  How does the Durbin–Watson statistic measure changes between residuals?  

Suppose the actual equation is \(Y_t=a+bX_t+u_t\) with \(u_t=\rho u_{t-1}+e_t\).

Substitute \(u_{t-1}=Y_{t-1}-a-bX_{t-1}\).

Collect the constant, current input and two lagged variables.

**Solution**

\(Y_t=a(1-\rho)+bX_t+\rho Y_{t-1}-\rho bX_{t-1}+e_t\). Adding only the lagged outcome misses the lagged input implied by this model.

### 28. Durbin–Watson is a residual-difference statistic

> **Previous**  Rewriting the model brings in both the previous outcome and the previous input.  
> **Next**  How does rearranging four residuals affect the Durbin–Watson statistic?  

The Durbin–Watson statistic (DW) compares the squared changes between neighboring residuals with their total squared size. Similar neighbors give a small numerator. Write \(\hat\rho_1\) for estimated lag-one correlation.

The Durbin Watson statistic compares changes in residuals with the size of the residuals themselves. Square the change between each pair of adjacent months and add those squares. Divide by the sum of squared residuals. For an approximation, first subtract the lag one residual correlation from one. Then double the result. For example, a correlation of zero point four gives twice zero point six, or one point two.

Keep the same six residuals, three positive ones and three negative ones. Group the signs together. One jump contributes four to the numerator. Rearrange them to get three jumps, and the statistic reaches two. Alternate the signs, and five jumps push it above three.

Values below two suggest positive adjacent residual association and values above two suggest negative association. The exact testing rule has additional conditions and depends on the design. It is not a generic rule that any value different from two proves misspecification. A lagged dependent regressor complicates the classical DW setting. We therefore use the more explicit auxiliary-regression formulation of the Breusch–Godfrey test for a chosen set of residual lags.

\(DW=\dfrac{\sum_{t=2}^T(\widehat u_t-\widehat u_{t-1})^2}{\sum_{t=1}^T\widehat u_t^2}\approx2(1-\widehat\rho_1)\).

Define the model and testing assumptions before turning a descriptive statistic into a decision.

### 29. Calculate Durbin–Watson for a smooth sequence

> **Previous**  It compares squared changes in adjacent residuals with their total sum of squares.  
> **Next**  Why is the link to the lag-one correlation only approximate?  

The animation used six residuals. Now return to our four-value sequences. For \((-2,-1,1,2)\) the successive changes are 1, 2, and 1.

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

The first gives \(6/10=0.6\). The second gives \((16+9+4)/10=2.9\). Large changes between neighbors increase the statistic.

### 30. Why is the shortcut only approximate?

> **Previous**  The sequence with larger jumps gives the larger statistic.  
> **Next**  Can a one-month check miss a pattern that repeats each year?  

Let \(S\) be the residual sum of squares and \(C\) the sum of adjacent residual products. Use \(\widehat\rho_1=C/S\) for the approximation.

Expand the squared differences. The first and last squared residuals appear only once.

Write the exact expression using the two endpoints.

**Solution**

\(DW=2-2C/S-(\widehat u_1^2+\widehat u_T^2)/S\). The endpoints matter in short series. A value near two is a descriptive clue and misses dependence at longer lags.

### 31. How can a monthly pattern escape a one-lag check?

> **Previous**  The first and last residuals each enter the sum of squared changes only once.  
> **Next**  How can we test several residual lags together?  

Suppose \(u_t=e_t+0.6e_{t-12}\) where the monthly innovations are independent and identically distributed with finite positive variance.

Compare the shock dates shared at lags one and twelve.

Which diagnostic would you add to the report?

**Solution**

Adjacent errors share no innovation. Errors twelve months apart share one. Examine the residual correlation at lag twelve and a justified set of monthly lags.

### 32. A Breusch–Godfrey test keeps the original regressors in its auxiliary model

> **Previous**  Errors a year apart may share shocks even if consecutive months do not.  
> **Next**  Which coefficients do we test when we include two residual lags?  

Can earlier residuals predict the current residual after accounting for the original inputs? The Breusch–Godfrey (BG) test applies the Week 6 Lagrange multiplier idea to this question.

Think back to our test for omitted experience terms. We asked whether extra variables explain the residuals from a smaller regression. Now the extra variables are earlier residuals.

Fit the accident equation first and save the residuals in date order. For April, use the original April predictors together with the March and February residuals to predict the April residual. Repeat for each usable month.

The null sets both residual lag coefficients to zero. The coefficients on the original inputs are free to adjust. If we include four earlier months, we test four restrictions together.

Multiply the number of observations used in this supporting regression by its R squared. Under the stated conditions use a chi squared reference with one degree of freedom per restriction. Record how the first months were handled. A rejection alone cannot tell us which lag matters.

For two lags write \(e_t=c+\text{original predictor terms}+\rho_1 e_{t-1}+\rho_2 e_{t-2}+v_t\). Here \(e_t\) is the saved residual, \(c\) the new intercept and \(v_t\) the new error.

Test \(H_0:\rho_1=\rho_2=0\). For \(q\) lags test all \(q\) lag coefficients together. Keep the original predictors in the supporting regression.

The conventional statistic is \(nR^2\) from that regression. Its large-sample \(\chi_q^2\) reference requires a valid mean model, constant error variance and regular large-sample conditions under the null.

**Practice:** For a four-lag rejection, can we conclude that the fourth lag alone matters?

**Explanation:** No. The test examines a group of four restrictions. An effect at the first lag could also lead to rejection.

### 33. Construct the diagnostic regression

> **Previous**  The Breusch–Godfrey test keeps the original inputs and adds lagged residuals.  
> **Next**  How do we turn a supporting regression into a joint test?  

Start from a static equation with constant, unemployment and a policy indicator. Test residual dependence up to two months.

Save the residuals in date order. Form one-month and two-month lags.

List every input to the auxiliary regression. Which coefficients are tested?

**Solution**

Regress the current residual on a constant, unemployment, the policy indicator and both residual lags. Test the two lag coefficients jointly. Retaining the original inputs matters.

### 34. Calculate a two-lag test

> **Previous**  We test both lags together while keeping unemployment and the policy indicator.  
> **Next**  Why might a hand calculation differ from the software result?  

Use the two-lag test you just specified. Under the usual null conditions, suppose its supporting regression uses 100 observations and gives \(R^2=0.072\).

Multiply the auxiliary fit share by the number of rows used in that regression. Compare \(nR^2\) with 5.991 for two restrictions.

Can you identify which lag is responsible?

**Solution**

The statistic is 7.2. The joint test rejects at five percent. It does not tell us that both lags are individually important or which economic mechanism was missed.

### 35. Why can software and a hand calculation differ?

> **Previous**  A joint rejection leaves open which lag or economic mechanism matters.  
> **Next**  What do the one- and four-month tests show for accident residuals?  

One auxiliary fit drops the first two dates because earlier residuals are unavailable. A second fills unavailable initial residual lags with zero.

Compare the number of rows and the columns used before comparing statistics.

Could changing just the multiplier reconcile the calculations?

**Solution**

The auxiliary regression itself changes, so its fit measure may change too. Match the initial observations, original regressors and lag order to reproduce software output.

### 36. Read the serial-correlation diagnostic

> **Previous**  Dropping early dates can change the fit as well as the sample size.  
> **Next**  What could explain the dependence left after calendar controls?  

Read the one-month and four-month rows separately. The four-month test covers every lag from one through four.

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

### 37. What would you investigate after a rejection?

> **Previous**  Both tests find evidence of dependence in the fitted accident model.  
> **Next**  How should a forecaster and a policy analyst use the test results?  

Return to the four-lag rejection. It tells us that earlier residuals carry information. Which two different stories could explain the same pattern?

List one omitted mean mechanism and one disturbance process that could each produce the result.

Design a check that separates their predictions as far as the available data allow.

**Solution**

Compare a plausible lagged traffic response on common dates and recheck residuals. A persistent unmeasured disruption could also matter. The test alone cannot choose a structural explanation.

### 38. Reproduce and interpret dated residual diagnostics

> **Previous**  A missing lag or a lasting disruption could each leave a residual pattern.  
> **Next**  Do the seasonal differences survive a change in the uncertainty calculation?  

Use traffic.csv and the diagnostics block in overleaf_technical.do. Report the residual plot, Durbin–Watson statistic, and Breusch–Godfrey tests at one and four lags.

Reproduce the static accident model. Record the Durbin Watson statistic and the Breusch Godfrey tests for one and four months. What do they tell us about the residuals?

Now consider three jobs. Forecast this month's accidents using information through last month. Estimate a static slope when only the errors are dependent. Assess the effect of a law adopted in response to a hidden risk. For each, write the target and your first action.

Finally test the eleven month indicators together. Keep all one hundred and eight months and use a four month covariance window. Does the earlier seasonal conclusion survive?

[Choose a remedy](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=12&mode=class&page=38&v=9f05888e8466). Give the target and available information first. Which action follows?

[Practice Q12.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=12&q=12.1)

**Practice:** Choose a first action for each goal. Forecast next month, estimate a valid static slope with dependent errors, or study a law responding to hidden risk. Retest all 11 month indicators on 108 months with a four-month covariance window.

### 39. Reproduce and interpret dated residual diagnostics: explanation

> **Previous**  The diagnostic gives evidence to weigh against the goal of each analysis.  
> **Next**  How should a forecaster and a policy analyst respond to the same pattern?  

On the same 108 months, the seasonal \(F(11,91)\) statistic falls from 10.29 with heteroskedasticity-robust standard errors to 7.58 with a four-month window. Both tests reject at 5%.

The Durbin Watson statistic is about one point two. The one month test asks whether the previous residual helps predict this one. The test statistic is about thirteen. The four month test checks four coefficients together and gives about sixteen point nine. Both p values are below five percent. We reject the null of no serial correlation at each of these orders. Those results alone cannot tell us what to change.

For a forecast, include useful information available by last month. For a static slope, the error may average to zero given the input history even when errors move together. Keep that equation and adjust uncertainty for dependence. If policy responds to a hidden cause of accidents, find a more credible comparison first.

The seasonal test gives an F statistic of seven point five eight with the four month window. We still reject the joint seasonal null.

Durbin–Watson: \(1.200475\), a descriptive residual check here.

BG(1): \(H_0:\rho_1=0\). \(\chi^2=13.010\), \(p=0.0003\).

BG(4): \(H_0:\rho_1=\cdots=\rho_4=0\). \(\chi^2=16.907\), \(p=0.0020\).

For forecasting, test a useful lag on future months. For a credible static slope, allow for dependence in the standard error. For policy responding to hidden risk, first investigate assignment.

[Choose a remedy](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=12&mode=class&page=39&v=9f05888e8466). First identify the source of the problem.

### 40. How would a residual check change for a forecast?

> **Previous**  The month indicators remain jointly significant with a four-month window.  
> **Next**  What if officials changed the law because they saw an unrecorded risk?  

A team must forecast one month ahead. A second team describes a conditional policy association using the same months.

Both find that recent residuals predict later residuals.

What should each team reconsider before reporting results?

**Solution**

The forecast team should test whether available past information improves future predictions. The policy team must check its identifying assumptions and use inference that addresses remaining dependence.

### 41. What an SE adjustment cannot repair

> **Previous**  A forecaster can check if past information improves predictions on new dates.  
> **Next**  How do we choose a response to the problem in the accident model?  

If rising risk prompted the law, changing the standard error cannot explain why officials acted.

Suppose officials introduce a law because they expect accidents to rise. If we cannot observe the risk they saw, it enters the error and helps explain when the law began. That is endogeneity. Changing the standard error leaves this problem in place.

A related problem can arise after adding last month's outcome to the equation. It contains the influence of last month's error. If that error is related to this month's error, the lagged outcome may also be related to the current error. OLS can then be inconsistent: collecting more months does not necessarily make it approach the target coefficient. A different SE formula cannot remove that regressor–error relation.

Check the comparison and the mean model before relying on an uncertainty adjustment. If the remaining concern is error dependence under a valid coefficient model, HAC may address it. If an included variable is related to the error, reconsider the model or the source of the comparison. Apply that sequence next when the question concerns inflation at a future date.

A risk that officials observed and the analyst missed can link the law indicator to the error.

Check the mean model and the policy comparison first. Then choose a standard error that allows for dependence across months.

**Practice:** Now suppose the previous outcome is correlated with the current error. What does a dependence-robust standard error change? What problem remains?

**Explanation:** It changes the estimated covariance around the fitted coefficients. It leaves the regressor–error correlation and potential coefficient inconsistency in place.

### 42. Choose an action that addresses the actual problem

> **Previous**  Hidden risk can affect both policy timing and accidents.  
> **Next**  What evidence would justify keeping a new lag in a forecast?  

A policy input is endogenous here when it is correlated with the regression error. Could unobserved road risk affect both the policy decision and accidents?

We have seen several reasons why a regression result might need attention. Choose the next action by naming which problem is present. If the mean equation is appropriate but its errors remain related across nearby dates, a justified HAC calculation can address uncertainty. If relevant past information still predicts the outcome, reconsider whether the mean equation needs that information.

If a regressor is related to the current error, changing the SE method cannot remove that relation. For example, officials might adopt a law because they anticipate an unrecorded rise in accident risk. This is a problem with the policy comparison, even if the residual dependence is also handled carefully. The study needs a reason why its policy variation can separate the law's effect from that changing risk.

Try making a recommendation in three steps. Name the problem, choose a response and state the assumption behind it. For example, suppose the mean model is valid but nearby errors are correlated. We could change how we estimate uncertainty if dependence weakens sufficiently with distance. That would still leave us needing evidence about why the law changed. Now write your own recommendation for the accident study.

**Practice:** A policy indicator responds to unobserved accident risk. Is the first remedy a longer HAC window?

**Explanation:** No. The named problem is policy endogeneity. A longer HAC window changes uncertainty estimates but does not create an exogenous policy comparison. Address the design or identify a defensible source of policy variation.

### 43. Write a decision rule for future analyses

> **Previous**  The response depends on whether the concern is prediction, bias, or precision.  
> **Week 13**  Should we revise the model, the uncertainty calculation, or both?  

An analyst proposes adding lags until every residual test has a large p-value.

Name a lag choice justified by the calendar. Specify an evaluation period before trying alternatives.

What evidence would justify retaining a new term?

**Solution**

A term should capture a defensible mechanism or improve a predeclared forecast comparison, with residual checks as supporting evidence. Repeated test searches obscure the meaning of the final p-value.

## Appendix

Further examples, practice and technical derivations for study after class.

### 44. Apply the reasoning to quarterly inflation

> **In class**  We can assess a new lag by testing forecasts on dates chosen in advance.  
> **Week 13**  Should we revise the model, the uncertainty calculation, or both?  

Try the same timing check with a new outcome. If production costs rise unexpectedly today, which quarter tells us how inflation responds a year later?

Consider an unexpected rise in production costs, such as a disruption to oil supply. Ask how it relates to inflation one year later. Inflation is the rate at which the general price level rises. In quarterly data, a year is four observation periods, so the horizon is four.

A local projection fits a separate regression for each horizon. For horizon four, use inflation four quarters later as the outcome and today's measured cost shock as a regressor. State which information you hold fixed. Whether the slope describes a causal response depends on how the shock is measured and what else affects future inflation.

Neighboring starting dates can share some future shocks in their errors. That is why we may use a covariance estimate that accounts for dependence. A H A C lag of twelve here reaches twelve quarters, or three years. In monthly data the same number would mean one year. Report both the frequency and the lag choice.

Inflation: rate of increase in the general price level

Quarterly h = 4: the outcome one year ahead

Local projection: a separate future-outcome regression for each horizon

HAC lag 12 in quarterly data: a three-year covariance window

**Practice:** A cost surprise arrives in the first quarter of 2025. Which outcome belongs at horizon 4? Does the window of 12 change this date?

**Explanation:** Use the first quarter of 2026. The 12-quarter window affects estimated uncertainty. It does not change the forecast horizon.

## Worked example · Do two months give two independent signals?

**Class slide 15**  Return to a two-month average. Which terms in its variance depend on the link between months?

Two monthly errors each have variance 1. We want the variance of their average. Covariance measures how the two errors move together.

If covariance rises from zero to 0.5, does the average become more precise?

When adjacent errors tend to move together, averaging them cancels less noise. The variance of the average rises from one half to three quarters.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=12&slide=6&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  Which covariance would give the two-month average a variance of 0.75?
