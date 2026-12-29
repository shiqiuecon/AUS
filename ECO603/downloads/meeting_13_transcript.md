# 13. Time series: corrections, heteroskedasticity and responses

Choose a time-series uncertainty method and estimate a response at a named horizon.

## Full class

### 01. Choose between revising the mean, estimator and covariance

> **Week 12**  Earlier residuals helped predict the current one. What should we do with that information?  
> **Next**  How can two analysts report the same slope but different intervals?  

The Week 12 test found that earlier residuals help predict current ones. The ministry wants a forecast and an estimate of the effect of a law. Do the two tasks call for the same change?

Last week we could partly predict the next accident residual from earlier residuals. What should we do with that information?

For a forecast, suppose the ministry knew about a road closure before the month began. If the closure helps predict accidents, include it in the rule for the expected count.

Now consider the law. Suppose that same closure began when the law took effect. A drop in accidents could reflect the closure. A different standard error cannot tell us how much of the drop came from the law.

Finally, suppose the comparison is credible and the remaining errors are related across months. We can keep the slope and change how we estimate its variance. Or we can model that relationship and change how we fit the regression. Start with the option that leaves the slope alone.

For a forecast, ask which information was available at the time. Adding a useful predictor changes the conditional mean.

For the law coefficient, ask whether an omitted cause also moved with the law. If it did, revisit the comparison.

If the comparison is credible, we can keep the slope and adjust its estimated variance for dependence. Modeling the errors explicitly can also change how we fit the line.

**Practice:** Would accounting for correlated errors by itself separate the law from a closure that always coincides with it?

**Explanation:** No. We still need variation or other evidence that separates the two changes.

### 02. What should change when the residuals are predictable?

> **Previous**  Predictable errors and unreliable standard errors call for different responses.  
> **Next**  How does a pair of residuals enter uncertainty about the policy slope?  

Suppose two analysts fit the same equation on the same dates. One accounts for serial dependence in uncertainty.

Keep the regression and its sample fixed.

A different estimate of uncertainty can widen the interval around the slope without moving its center.

If yesterday's information also predicts the mean of today's error, reconsider the forecasting equation itself.

Both obtain the same fitted slope of 0.40.

Standard errors of 0.10 and 0.15 give different interval widths.

If past information predicts the mean error, revisit the forecast itself.

**Practice:** Use the normal approximation. Which estimate has a wider 95% interval and by what factor?

**Explanation:** Both centers are 0.40. The second interval is \(0.15/0.10=1.5\) times as wide because both use the same multiplier.

### 03. What goes into the cross-month calculation?

> **Previous**  Accounting for dependence can change the interval while leaving the slope fixed.  
> **Next**  How much weight should a pair of months receive in the variance estimate?  

Combine the Week 4 idea of a gap after adjustment with the Week 12 rule for pairs. The policy gaps are both 0.5. The accident residuals are 0.04 and −0.02 log points.

How do we carry a pair of accident residuals into uncertainty about a policy slope? Start with one month. Suppose the law indicator is half a unit above what the other inputs predict. Multiply that half by the residual of four hundredths. We get two hundredths. In the next month, the same input gap goes with a negative residual. Now pair the two monthly contributions. Their product is negative. What if the second residual changed sign? Would that change the squares, the product, or both?

Multiply the policy gap by the residual each month. The contributions are \(0.5(0.04)=0.02\) and \(0.5(-0.02)=-0.01\).

Their product is \(-0.0002\). Choose a rule that counts only immediate neighbors, a one-month window. Give each neighbor pair half weight. We count it twice, once in each order.

**Practice:** What happens to this pair’s contribution if we reverse the sign of the second residual?

**Explanation:** The weighted contribution changes from −0.0002 to +0.0002 before the final scaling. The squares of the individual contributions stay the same.

### 04. Use HAC to account for unequal spread and time dependence

> **Previous**  The calculation pairs monthly products of an input gap and a residual. Their signs matter.  
> **Next**  How do we calculate each month’s contribution to the slope estimate?  

A HAC calculation allows unequal variance and correlation across time. For \(T\) months, multiply the input gap after controls \(r_t\) by the fitted residual \(\hat u_t\). Pair these products \(h\) months apart up to the maximum gap \(L\).

Call the input left after removing other predictors r. Multiply it by the fitted residual. This is our sample version of the monthly contribution from Week Eleven. We use these products to estimate uncertainty under unequal variance and serial dependence.

Watch how the weights change. With a window of one month, adjacent months get half weight. With two months, the weights are two thirds and one third. Extend the window to four months. Even the weight on the nearest pair changes.

At lag four the weights for gaps of one through four months are zero point eight, zero point six, zero point four and zero point two. More distant pairs get zero weight. Divide by the square of the total squared input remainders. The formula omits a small sample adjustment.

Four months is an illustration. Compare windows of one, four and eight months on the same observations. For general weak dependence, consistency usually requires the window to grow with the sample while remaining small relative to it. The slope stays fixed throughout.

Estimated contribution \(\widehat s_t=r_t\widehat u_t\)

\(w_h=1-h/(L+1)\) for \(h=1,\ldots,L\). For \(L=4\): \(0.8,0.6,0.4,0.2\). Nearby months receive more weight.

\(\widehat{\operatorname{Var}}(\widehat\beta)=\dfrac{\sum_t\widehat s_t^2+2\sum_{h=1}^L w_h\sum_{t=h+1}^T\widehat s_t\widehat s_{t-h}}{(\sum_t r_t^2)^2}\) Before the degrees-of-freedom adjustment.

Fixed windows illustrate sensitivity. For general consistency typically \(L\to\infty\) and \(L/T\to0\) with suitable dependence and moments.

### 05. Build the quantity that carries information across months

> **Previous**  Newey–West gives less weight to pairs farther apart in time.  
> **Next**  How does one lag affect the estimated variance in our four-row example?  

In a simple illustration the input remaining after controls is \(r=(-1,-1,1,1)\). The fitted residuals are \((1,-1,-1,1)\).

Multiply input by residual in each row to form the four contributions.

Add the squared contributions. Then add products of adjacent contributions.

Month | 1 | 2 | 3 | 4
--- | --- | --- | --- | ---
Input gap | −1 | −1 | 1 | 1
Residual | 1 | −1 | −1 | 1
Product | ? | ? | ? | ?

**Solution**

Month | 1 | 2 | 3 | 4
--- | --- | --- | --- | ---
Input gap | −1 | −1 | 1 | 1
Residual | 1 | −1 | −1 | 1
Product | −1 | 1 | −1 | 1

The contributions are \((-1,1,-1,1)\). Squares sum to 4. Adjacent products sum to \(-3\). The sign of the products matters.

### 06. Reconstruct a one-lag variance by hand

> **Previous**  Multiply the input left after controls by that month’s fitted residual.  
> **Next**  How long is a window of twelve lags in quarterly data?  

Use the four monthly contributions \((-1,1,-1,1)\). A one-lag window gives adjacent pairs weight \(1-1/2=0.5\).

The denominator is \((\sum r_t^2)^2=16\). Add the weighted cross-date contribution twice.

Compare with using squares alone. Ignore finite-sample corrections for this illustration.

**Solution**

The one-lag variance is \([4+2(0.5)(-3)]/16=1/16\). Squares alone give \(4/16\). Allowing for dependence can reduce an estimated variance. Four dates illustrate arithmetic only.

### 07. Interpret the lag in calendar time

> **Previous**  Negative products for neighboring months reduce this variance estimate.  
> **Next**  Can we predict the size of an error even if we cannot predict its sign?  

In monthly data, lag 4 pairs a month with the month four months earlier. Let \(L\) be the largest lag included and \(k\) the gap between two dates. Bartlett weights fall as the gap grows.

Our maximum lag L must be interpreted using the data frequency, meaning how often we observe the series. These observations are monthly, so lag(4) allows covariance contributions through four months. In quarterly data, one observation covers three months. The same lag option would reach four quarters, or one year.

This maximum lag is also called a bandwidth in this setting. It controls how far apart two observations can be and still contribute directly to the estimated covariance. It does not add lagged accidents, lagged policy variables or more seasonal controls to the regression equation. Adding those variables would change the mean model. Selecting this window changes the uncertainty calculation.

Move L in the graph and watch which weights remain positive. A larger window includes more estimated covariance contributions, but it does not guarantee a larger or better SE. Those extra terms can add noise, and their values can have different signs. The graph changes the taper weights only. It does not rerun Stata. To compare actual SEs for several windows, we would run the same regression with each stated lag choice and explain why those windows are plausible for the application.

\(w_k=1-\dfrac{k}{L+1},\quad k=0,\ldots,L\)

Bartlett weights taper cross-date products of regressor remainders and residuals.

**Practice:** For quarterly data, what calendar window is lag(12)? Does that option add twelve regressors?

**Explanation:** It reaches twelve quarters, or three years. It adjusts the covariance calculation. It adds no conditional-mean regressors.

### 08. Predictable error variance is different from a predictable error mean

> **Previous**  Twelve quarterly lags let the calculation reach back three years.  
> **Next**  What do yesterday’s errors of 3 and negative 3 imply for today’s risk?  

Large errors may follow large errors even if their signs are hard to predict. The test here checks squared residuals. The earlier accident mean still needs attention.

Large disturbances can cluster even when their signs are unpredictable. In the displayed model, the error averages to zero given the past. Its variance depends on the previous squared error. This is autoregressive conditional heteroskedasticity, or A R C H.

To check that pattern, regress squared residuals on a constant and the previous squared residual. The null sets the lag coefficient to zero. The actual statistic is about zero point three five and the p value is about zero point five five.

Which residuals did we use? These come from the static accident model. We already found serial correlation there. Revisit the mean and residual dynamics before relying on the usual reference distribution. Test the revised residuals again. Even a valid failure to reject this one pattern leaves other forms of changing variance possible.

\(I_{t-1}\): information available through the previous period. \(E[u_t\mid I_{t-1}]=0\).

Autoregressive conditional heteroskedasticity with one lag, ARCH(1) \(\operatorname{Var}(u_t\mid I_{t-1})=\alpha_0+\alpha_1u_{t-1}^2\), with \(\alpha_0>0,\ \alpha_1\ge0\).

Conventional diagnostic: regress residual squares on a constant and their selected lags.

Actual monthly diagnostic: \(\chi_1^2\approx0.350\), \(p\approx0.554\). The large p-value gives little evidence of this one-lag variance pattern. Earlier tests of the signed residuals asked a different question.

[Check the diagnosis](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=13&mode=class&page=8&v=9f05888e8466). Can a different covariance estimate solve this problem?

```text
. estat archlm, lags(1)
LM test for autoregressive conditional heteroskedasticity (ARCH)
---------------------------------------------------------------------------
    lags(p)  |          chi2               df                 Prob > chi2
-------------+-------------------------------------------------------------
       1     |          0.350               1                   0.5540
---------------------------------------------------------------------------
         H0: no ARCH effects      vs.  H1: ARCH(p) disturbance
```

### 09. How can volatility be forecast without the sign?

> **Previous**  A model can allow yesterday’s squared error to predict today’s variance.  
> **Next**  How can we test whether earlier squared residuals predict today’s?  

Volatility describes how widely errors vary. Suppose \(u_t\) has conditional mean zero and conditional variance \(1+0.4u_{t-1}^2\).

Compare yesterday’s errors of 1, 3 and \(-3\).

What is today’s expected error and variance in each case?

**Solution**

The expected error stays zero. The variances are 1.4, 4.6 and 4.6. Large past misses can signal larger uncertainty whichever way they went.

### 10. Which regression tests for persistent volatility?

> **Previous**  The two errors predict equal variances because they have the same square.  
> **Next**  Which row gives the seat belt law estimate in the accident regression?  

Try a separate two-lag example. An analyst fits the mean equation and has 120 usable dates after forming two lags of squared residuals.

For illustration the regression of squared residuals on a constant and the two lags gives \(R^2=0.06\).

Test both lag coefficients at zero under standard large-sample null conditions.

**Solution**

The statistic is \(120(0.06)=7.2\), above 5.991 for two restrictions. Check the mean model before interpreting this as changing conditional variance.

### 11. Run the conventional regression

> **Previous**  The test checks the lag coefficients jointly and relies on a valid mean model.  
> **Next**  What changes when we allow for unequal error variances?  

Return to the 108 months of accident data. Find the seat belt law coefficient and its conventional standard error. We will keep the equation and sample fixed.

Read the regression command above the table. Each observation represents one month. We model the log of total accidents. Keep the time trend, indicators for the months of the year, both traffic laws, unemployment and the weekend measure. We will use these same variables for all three estimates of uncertainty.

Find beltlaw in the output. Its coefficient is about 0.09545 and its conventional standard error is 0.01424. The constant is the intercept. Calendar-month coefficients compare each month to January. Their rows are in the full output download.

The t column compares a coefficient with zero in standard-error units. The p-value and confidence interval use the conventional uncertainty calculation. Keep the law coefficient and its standard error in view when we rerun the same equation with robust inference.

```text
. regress logacc trend i.month unem spdlaw beltlaw wkends

------------------------------------------------------------------------------
      logacc | Coefficient  Std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
       trend |   .0011011   .0002579     4.27   0.000     .0005889    .0016133
             |
        unem |  -.0212173   .0033974    -6.25   0.000    -.0279659   -.0144688
      spdlaw |  -.0537593   .0126036    -4.27   0.000    -.0787948   -.0287238
     beltlaw |   .0954526    .014235     6.71   0.000     .0671765    .1237288
      wkends |   .0033333   .0037761     0.88   0.380    -.0041675    .0108342
       _cons |   10.63986   .0630859   168.66   0.000     10.51455    10.76518
------------------------------------------------------------------------------
```

### 12. Run heteroskedasticity-robust inference

> **Previous**  The conventional fit gives a law coefficient of about 0.095 on the log scale.  
> **Next**  How does the four-month calculation account for estimating 17 coefficients?  

vce(robust) allows unequal error variance, while preserving the OLS coefficients.

Watch the row for the seat belt law. The law coefficient remains about zero point zero nine five. Only the calculation of uncertainty changes. Allowing unequal error variances reduces the standard error from about zero point zero one four to about zero point zero one two. Compare the standard error in this row with the value on the previous slide.

Why can the line stay while the SE moves? OLS still minimizes the same sum of squared residuals on the same observations. The robust option changes how we estimate variation in the resulting coefficient. It allows unequal error variance, but does not generally include the cross-month covariance terms we studied in the averaging example.

In this dataset the robust SE is smaller, not larger. That fact alone does not show whether it is the suitable method. The question is which error patterns the calculation allows and whether those conditions describe this application. Since the residual evidence suggests dependence across months, we will next allow those cross-date contributions using Newey–West.

```text
. regress logacc trend i.month unem spdlaw beltlaw wkends, vce(robust)

------------------------------------------------------------------------------
             |               Robust
      logacc | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
       trend |   .0011011   .0002676     4.12   0.000     .0005696    .0016326
             |
        unem |  -.0212173   .0038238    -5.55   0.000    -.0288128   -.0136218
      spdlaw |  -.0537593   .0120059    -4.48   0.000    -.0776076    -.029911
     beltlaw |   .0954526   .0123682     7.72   0.000     .0708847    .1200206
      wkends |   .0033333   .0039443     0.85   0.400    -.0045016    .0111682
       _cons |   10.63986   .0681238   156.18   0.000     10.50454    10.77518
------------------------------------------------------------------------------
```

### 13. Run Newey–West on the same model

> **Previous**  The robust standard error falls, but it still omits cross-month covariance.  
> **Next**  What stays the same across all three accident regressions?  

Count the intercept, trend, eleven month indicators, two laws, unemployment and the weekend measure. That leaves \(108-17=91\) degrees of freedom. The reported SE is \(0.01734746\sqrt{108/91}\approx0.01889849\).

Run Newey West on the same one hundred and eight months. Four specifies the longest gap in the covariance calculation. The predictors stay fixed.

Read the seat belt law row. The coefficient is still about zero point zero nine five. The unadjusted formula gives a standard error of about zero point zero one seven three five. We fitted seventeen coefficients. That leaves ninety one degrees of freedom. Divide one hundred and eight by ninety one. Take the square root of that ratio and multiply the unadjusted standard error by it. Now read the standard error in the seat belt law row. It rounds to zero point zero one eight nine.

Compare this with zero point zero one two four when we allowed only unequal variances. The slope stayed fixed. We changed how we measured uncertainty.

[Compare actual standard errors](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=13&mode=class&page=13&v=9f05888e8466). Hold the observations and equation fixed.

```text
. newey logacc trend i.month unem spdlaw beltlaw wkends, lag(4)

------------------------------------------------------------------------------
             |             Newey–West
      logacc | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
       trend |   .0011011   .0003897     2.83   0.006      .000327    .0018752
             |
        unem |  -.0212173   .0051302    -4.14   0.000    -.0314079   -.0110268
      spdlaw |  -.0537593   .0170449    -3.15   0.002    -.0876169   -.0199018
     beltlaw |   .0954526   .0188985     5.05   0.000     .0579131    .1329922
      wkends |   .0033333   .0028746     1.16   0.249    -.0023768    .0090434
       _cons |   10.63986   .0635823   167.34   0.000     10.51356    10.76616
------------------------------------------------------------------------------
```

### 14. What stays fixed in the three fits?

> **Previous**  The adjustment uses the 91 residual degrees of freedom left from 108 months.  
> **Next**  How precise is the law coefficient on the log scale?  

Each bar uses the same seat belt coefficient plus or minus 1.96 standard errors. The Stata tables use a t reference. Compare the three bar widths on the log scale.

We are now ready to compare the three SE methods in the actual accident regression. The outcome, regressors and 108 observations are identical in all three fits. Conventional, heteroskedasticity-robust and Newey–West calculations therefore report the same OLS law coefficient. The different bars show different estimated uncertainty, rather than three different estimated policy relationships.

Each bar is an approximate 95% confidence interval calculated as the estimate plus or minus 1.96 SEs. A confidence interval comes from a procedure designed to cover the population coefficient at its stated rate across comparable datasets. The multiplier 1.96 uses a normal reference distribution, the familiar bell-shaped pattern that gives a large-sample approximation under suitable conditions. Stata's tables use their own stated reference rule, so their interval endpoints differ slightly from this graph.

Notice that the robust SE is smaller than the conventional SE, while the HAC4 SE is larger. HAC4 means Newey–West with a maximum of four lags. There is no rule that a robust SE must always increase. We should choose a method because its assumptions match the dependence in the application, not because it gives the widest interval or the preferred test result. With that distinction clear, we can ask which problems this adjustment still leaves unresolved.

### 15. Calculate, then explain the comparison

> **Previous**  The equation, months, and fitted law coefficient match across all three fits.  
> **Next**  How do we express the log difference and its uncertainty in percent?  

Calculate the test and interval, then report what they describe.

Use the three SEs to calculate the t ratio for a zero-coefficient null. The coefficient is the same each time, so divide about 0.09545 by each SE. The results are approximately 6.71 with conventional SEs, 7.72 with robust SEs and 5.05 with HAC4. Different uncertainty calculations change how far the estimate lies from zero in SE units.

Using the normal large-sample rule, an absolute ratio above about 1.96 rejects a zero null at the two-sided 5% level. All three ratios pass that threshold here. Yet they do not express the same amount of uncertainty. With the HAC4 SE, the approximate 95% interval is 0.09545±1.96×0.01890, or about [0.05841, 0.13249]. These endpoints are in log-outcome coefficient units, not percent.

Write the result as part of an empirical report. State that the data are monthly, describe the fitted law association, give the uncertainty method and name its four-month window. Then state the main condition that the report has not established, such as the absence of unmeasured changes related to policy timing. A precise report explains both the number and the comparison behind it.

**Practice:** Use the law estimate \(\widehat b=0.09545264\) and four-month standard error \(0.01889849\). Test a zero coefficient and form an approximate 95% interval using 1.96.

**Explanation:** t≈5.05. The large-sample interval is 0.09545264±1.96×0.01889849≈[0.05841, 0.13249], on the log-outcome coefficient scale. This is uncertainty about the fitted coefficient under the inference assumptions. It is not automatically an interval for a causal law effect.

### 16. Convert the fitted log difference into percent

> **Previous**  The four-month calculation gives an approximate interval from 0.058 to 0.132.  
> **Next**  Does a link between disturbances also link the input to the error?  

The Stata command nlcom converts the estimated log difference to percent. The derivative \(g^\prime(b)\) measures how fast the percent difference changes with the log coefficient. It also converts the standard error approximately.

Start with the belt-law coefficient, about 0.09545 on the log scale. Take its exponential, subtract one, then multiply by one hundred. The fitted contrast is about 10.02 percent between the exponentiated fits.

The second line gives the local slope of that transformation. It is one hundred times the exponential of b, about 110.02 at our estimate. If b moves by 0.01 near this point, the percentage contrast moves by about 1.10 percentage units.

Multiply the local slope by the Newey–West standard error of about 0.01890. The transformed standard error is about 2.08 percentage units. This is the delta method, a local approximation that passes uncertainty through a function. Stata's nlcom uses the fitted covariance to make this calculation. If you want a contrast between arithmetic mean accidents, also check the retransformation factors from the log-model lesson.

\(g(b)=100\{\exp(b)-1\}\)

\(g\,\!^{\prime}(b)=100\exp(b)\approx110.02\)

\(SE\{g(\widehat b)\}\approx|g\,\!^{\prime}(\widehat b)|SE(\widehat b)\approx2.08\) percentage units

```text
. nlcom 100*(exp(_b[beltlaw])-1)

------------------------------------------------------------------------------
      logacc | Coefficient  Std. err.      z    P>|z|     [95% conf. interval]
-------------+----------------------------------------------------------------
       _nl_1 |   10.01567    2.07913     4.82   0.000     5.940653    14.09069
------------------------------------------------------------------------------
```

### 17. DAG practice: persistent disturbances and HAC

> **Previous**  The exponentiated fits differ by about 10%, with a standard error near 2.08 points.  
> **Next**  Which arrows change when we adjust for dependence across dates?  

Trace the connection between the two disturbances. Does any route also reach the input?

The earlier disturbance affects the current disturbance, but the input nodes have no common-cause connection to these disturbances in the stated graph. Does disturbance persistence alone create regressor endogeneity? What does HAC change, and which arrows does it remove?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=13&mode=class&page=17&v=9f05888e8466). Trace the paths and explain why each one is open or blocked.

[Practice Q13.9](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=13&q=13.9)

**Practice:** The earlier disturbance affects the current disturbance, but the input nodes have no common-cause connection to these disturbances in the stated graph. Does disturbance persistence alone create regressor endogeneity? What does HAC change, and which arrows does it remove?

### 18. DAG practice: persistent disturbances and HAC: explanation

> **Previous**  The diagram lets us trace the disturbance path separately from the input path.  
> **Next**  How should the accident study respond to persistent errors?  

Errors can move together across dates even if the inputs are unrelated to them.

Persistence alone need not create endogeneity in this proposed model. It can create dependent outcomes and errors while the relevant input–disturbance mean conditions remain valid. Those are separate questions.

HAC changes the estimated covariance of the coefficient under suitable exogeneity, dependence and sample conditions. It removes no causal arrows and keeps OLS coefficients fixed on an identical specification and sample. If the actual input selection process introduces a common-cause route to the disturbance, HAC does not close that new route.

Persistence alone need not create endogeneity in this proposed model. It can create dependent outcomes and errors while the relevant input–disturbance mean conditions remain valid. Those are separate questions. HAC changes the estimated covariance of the coefficient under suitable exogeneity, dependence and sample conditions. It removes no causal arrows and keeps OLS coefficients fixed on an identical specification and sample. If the actual input selection process introduces a common-cause route to the disturbance, HAC does not close that new route.

### 19. Which change addresses the problem we found?

> **Previous**  A covariance adjustment leaves the causal paths in the diagram unchanged.  
> **Next**  Which proposal must keep the original least squares slope?  

In California we do not know the true policy response. Later we will generate quarterly inflation from a rule we know, so we can check whether a measured response comes close to the truth.

The serial-correlation lesson left two tasks: check whether the conditional mean uses relevant past information, and estimate uncertainty for dependence that remains. In this second part, we compare actual dynamic and Prais–Winsten accident fits, then apply the same reasoning to future inflation responses.

The quarterly inflation example is a controlled simulation with a known shock and known population response. Its Stata output is real software output from generated data, not an empirical estimate for a country. Knowing the truth lets us see how finite samples and horizon choices affect reported response paths without pretending that a regression identifies a real macroeconomic shock by itself.

### 20. Which remedy changes the estimated coefficient?

> **Previous**  We can reconsider the predictors, model the errors, or revise uncertainty.  
> **Next**  How do we remove the part of the error carried over from last month?  

Compare three proposals for a monthly model. One adds a lag, one transforms rows to model the error process and one changes only the covariance estimate.

Keep the outcome and original estimation dates the same.

Which proposal must leave the original least squares coefficient unchanged?

**Solution**

Changing only the covariance leaves the slope fixed. Adding a lag changes the comparison. Transforming rows changes the fitting criterion and may change the estimate.

### 21. Transform a serial-error equation step by step

> **Previous**  Changing only the covariance estimate preserves the original fit.  
> **Next**  What happens to the constant when we subtract 60% of the previous row?  

In Week 11, the outcome carried part of its past forward. Now suppose the error does. If the carryover is \(\rho=0.6\), why subtract 60% of the entire previous row?

What if we are willing to model how the errors move together? Suppose sixty percent of last month’s error carries into this month. We want to remove that part without changing the meaning of the slope.

Write the original equation twice, once for each month. The error rule says that today’s error contains part of the old one plus a fresh innovation.

Subtract sixty percent of the earlier equation from the current one. The old error cancels, leaving the innovation. This cancellation depends on the assumed error rule.

Apply the subtraction to both sides. The outcome changes, the input changes, and the constant column changes from one to point four. The same slope still multiplies the transformed input. Why would subtracting only from the outcome give us a different model?

Mean equation \(Y_t=a+\beta X_t+u_t\). Error rule \(u_t=\rho u_{t-1}+\varepsilon_t\), where \(\varepsilon_t\) is a fresh innovation.

Subtract \(\rho\) times the previous equation from today’s. The error becomes \(u_t-\rho u_{t-1}=\varepsilon_t\).

The transformed equation is \(Y_t-\rho Y_{t-1}=a(1-\rho)+\beta(X_t-\rho X_{t-1})+\varepsilon_t\). The constant column also changes.

**Practice:** What happens to the constant column if the carryover is −0.3?

**Explanation:** The transformed constant is \(1-(-0.3)=1.3\). The intercept contribution is \(1.3a\).

### 22. Transform one row, including the constant

> **Previous**  Subtract the same fraction of the previous row from every column.  
> **Next**  Why subtract only part of the previous observation?  

Take persistence \(\rho=0.6\). The earlier row has outcome 10 and input 4. The current row has outcome 13 and input 5.

Subtract 0.6 times the previous row from the current row.

Compute the new outcome, input and intercept column.

Row | Outcome | Input | Constant
--- | --- | --- | ---
Earlier | 10 | 4 | 1
Current | 13 | 5 | 1
Transformed | ? | ? | ?

**Solution**

Row | Outcome | Input | Constant
--- | --- | --- | ---
Earlier | 10 | 4 | 1
Current | 13 | 5 | 1
Transformed | 7 | 2.6 | 0.4

The row becomes \((13-0.6(10),5-0.6(4),1-0.6)=(7,2.6,0.4)\). A fresh column of ones would change the coefficient scale.

### 23. Why does the transformed error lose its dependence?

> **Previous**  The transformed constant is 0.4, and the transformed input is 2.6.  
> **Next**  How can we transform the rows if we do not know persistence?  

Assume the error obeys \(u_t=0.6u_{t-1}+e_t\) with independent innovations of common variance.

Try subtracting 0.6 times the previous error and then subtracting the entire previous error.

Which operation leaves just the innovation?

**Solution**

The first gives \(e_t\). Full differencing gives \(e_t-0.4u_{t-1}\). Differencing and the proposed error transformation solve different problems.

### 24. Make the transformation feasible

> **Previous**  Using the true persistence coefficient leaves just the new shock.  
> **Next**  What if we subtract too little of the previous error?  

Prais–Winsten estimates persistence and keeps the first observation. Use \(\rho=0.5\) in this new example. The outcome rises from 10 to 12 and the input from 2 to 3.

The carry-over rho is usually unknown. Prais–Winsten estimates it from the fitted error pattern and uses that estimate to transform the outcome and every regressor. With rho equal to 0.5, an outcome pair of ten followed by twelve gives a transformed later outcome of twelve minus five, or seven. A regressor pair of two followed by three becomes three minus one, or two. The intercept column becomes one half.

For stationary AR(1) errors with absolute rho below one, the first observation has a different variance from the transformed later innovations. Prais–Winsten retains it with a square-root-of-one-minus-rho-squared weight. The method therefore uses a structured error model and can change coefficients as well as standard errors. Its potential precision gain depends on that structure and the exogeneity assumptions being credible. It is not interchangeable with retaining OLS and using HAC.

For \(\rho=0.5\): \(12-0.5(10)=7\), \(3-0.5(2)=2\)

With stationary first-order errors and \(\lvert\rho\rvert<1\), multiply every first-row entry by \(\sqrt{1-\rho^2}\). There is no preceding row to subtract.

Estimate rho, transform all columns, and fit the transformed equation.

### 25. What can go wrong with estimated persistence?

> **Previous**  Prais–Winsten estimates persistence and gives the first row a separate weight.  
> **Next**  How much does the law estimate change under Prais–Winsten?  

Return to the model with true persistence 0.6. What if our estimate is only 0.3 and we use it to transform the data?

Substitute the actual error equation into \(u_t-0.3u_{t-1}\).

What remains predictable? How should we check the fit?

**Solution**

The transformed error is \(0.3u_{t-1}+e_t\). Inspect the transformed residuals for remaining dependence. Estimating a transformation cannot guarantee the assumed model.

### 26. Prais–Winsten models an AR(1) error process

> **Previous**  Underestimating persistence can leave predictable variation in the residuals.  
> **Next**  How can the first row enter without an earlier observation?  

Return to the monthly accident data. Compare this seat belt law coefficient with the earlier least squares estimate of about 0.095.

Prais–Winsten estimates an AR(1) carry-over in the errors and transforms the regression accordingly, including a special first-observation adjustment. In the original accident equation, its law coefficient is 0.101 with SE 0.020. It is not required to equal the OLS coefficient.

The potential efficiency benefit depends on the error model and appropriate regressor assumptions. If that structure is not credible, the resulting precision claim may be misleading. Compare this with HAC, which addresses selected covariance contributions without imposing exactly this AR(1) transformation. A method is useful when its assumptions fit the problem, not because its name contains correction.

**Practice:** Why can the new law estimate of about 0.101 differ from 0.095?

**Explanation:** Prais–Winsten fits transformed rows. It can change the coefficient, while Newey–West changes the estimated uncertainty for the existing least squares fit.

```text
. prais logacc trend i.month unem spdlaw beltlaw wkends

------------------------------------------------------------------------------
      logacc | Coefficient  Std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
       trend |   .0009183    .000368     2.50   0.014     .0001874    .0016493
             |
        unem |   -.019975   .0047144    -4.24   0.000    -.0293397   -.0106104
      spdlaw |   -.045256   .0179614    -2.52   0.013     -.080934   -.0095779
     beltlaw |   .1008944   .0201055     5.02   0.000     .0609572    .1408315
      wkends |   .0042874   .0028062     1.53   0.130    -.0012867    .0098615
       _cons |   10.61796   .0628171   169.03   0.000     10.49318    10.74274
-------------+----------------------------------------------------------------
```

### 27. The first observation needs its own GLS transformation

> **Previous**  The transformed fit gives a law coefficient of about 0.101.  
> **Next**  Which part of the first date does Prais–Winsten retain?  

Quasi-differencing subtracts \(\rho\) times the previous row. On the first date there is no earlier row, so generalized least squares (GLS) uses a separate weight.

For an AR one error model with absolute rho below one, subtract rho times the lagged regression equation at dates after the first. This gives the innovation e t as the transformed error. If the initial error is drawn from the stationary AR one distribution, multiplying the first row of the entire regression by square root of one minus rho squared puts its error on the same variance scale.

Prais–Winsten keeps this adjusted first row. Cochrane–Orcutt drops it. In practice rho is estimated, so feasible GLS needs a credible error specification and additional conditions for its large-sample claims. Transform the intercept and every regressor as well as the outcome. Ordinary first differencing instead uses rho equal to one in the algebra. It is not interchangeable with a stationary-error GLS model.

For \(t\ge2\): \(Y_t-\rho Y_{t-1}=(1-\rho)\beta_0+\beta_1(X_t-\rho X_{t-1})+e_t\).

Stationary first row: \((Y_1^\star,X_1^\star,1^\star)=\sqrt{1-\rho^2}(Y_1,X_1,1)\).

Estimated rho and a misspecified error process require care.

### 28. How should the first date enter?

> **Previous**  Under stationary errors, a common weight rescales every column in the first row.  
> **Next**  How do we tell a new predictor from a new way of fitting the equation?  

For a stationary error with persistence 0.6, multiply the first row by \(\sqrt{1-0.6^2}=0.8\).

The first row has outcome 10, input 4 and constant 1. Cochrane–Orcutt begins with the first pair of dates and leaves out the separate first row.

What does Prais–Winsten keep that Cochrane–Orcutt drops?

**Solution**

Prais–Winsten uses the transformed first row \((8,3.2,0.8)\). Cochrane–Orcutt starts at the second date. In a short series this choice can visibly affect estimates.

### 29. Model or inference?

> **Previous**  With persistence 0.6, the first row gets a weight of 0.8.  
> **Next**  Which of the three changes can move the fitted slope?  

Which change introduces a new predictor, and which changes only the uncertainty estimate?

Compare adding a lagged regressor, changing OLS SEs to HAC, and fitting Prais–Winsten. Which can change coefficients?

Compare three operations: add a predictor, retain OLS but change covariance, or transform the equation using a modeled error process.

[Practice Q13.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=13&q=13.1)

**Practice:** Compare adding a lagged regressor, changing OLS SEs to HAC, and fitting Prais–Winsten. Which can change coefficients?

### 30. Model or inference?: explanation

> **Previous**  We can compare each proposal by asking which part of the calculation it changes.  
> **Next**  How does a one-time cost shock affect inflation in the simulation?  

Compare adding regressors, changing only the uncertainty calculation, and transforming the equation with Prais–Winsten.

Adding regressors changes the conditional-mean model and generally the OLS coefficients and sample. HAC on the identical specification and sample preserves OLS coefficients. The third method transforms the equation using an assumed error process. Both the coefficients and their standard errors can change, so we need to justify that assumption.

Adding regressors changes the conditional mean model and may change the sample. HAC keeps the OLS coefficients for the same sample and specification. Prais–Winsten transforms the equation using a model for the errors. Justify that model because both coefficients and standard errors can change.

### 31. Specify the known quarterly data-generating rule

> **Previous**  The traffic data do not reveal the true policy effect. A simulation lets us check a known response.  
> **Next**  How much of the shock remains four quarters later?  

Switch from monthly accidents to simulated quarterly inflation \(\pi_t\), the growth rate of the price level. The cost shock \(s_t\) and other shock \(\varepsilon_t\) are independent of each other and across quarters.

What happens to inflation after an unexpected rise in costs? To learn how to estimate that response, we will simulate quarterly data. Inflation measures the rate at which the price level changes. The Greek letter pi denotes inflation. Each quarter carries forward sixty percent of last quarter's inflation. We add eight tenths of a measured shock, S, plus a separate innovation, epsilon. In this simulation, both shocks are independent across dates and independent of each other.

Define the intervention as increasing the current s by one while holding all other external draws and the previous inflation value fixed. The inflation mechanism is then allowed to carry the change forward. Inflation rises by 0.8 immediately, 0.48 next quarter and 0.288 the quarter after. At horizon h, measured in quarters after the initial date, the known response is 0.8 times 0.6 to power h. This response is known because we specified the causal mechanism and its inputs. It is not a fitted historical policy effect.

Continue to quarter four. Sixty percent carries forward each quarter, leaving a response of about zero point one zero four. That smooth path comes from our rule. Sampling variation can make an estimated path look quite different.

\(\pi_t=0.6\pi_{t-1}+0.8s_t+\varepsilon_t\)

Raise \(s_t\) by one unit once. Hold other shock draws fixed and allow inflation to adjust. The initial change is 0.8. Each quarter retains 60% of the previous change.

Known intervention response: \(0.8(0.6)^h\)

### 32. Trace one innovation through four quarters

> **Previous**  The initial response is 0.8, and each quarter carries forward 60% of it.  
> **Next**  When the horizon changes, which date moves?  

In the quarterly experiment inflation carries forward 0.6 of its previous value. The impact of a one-unit shock is 0.8.

After the impact, hold future shock draws identical across the two paths.

Calculate the gaps at horizons one through four. How much of the original response remains after a year?

Horizon | 0 | 1 | 2 | 3 | 4
--- | --- | --- | --- | --- | ---
Gap | 0.8 | ? | ? | ? | ?

**Solution**

Horizon | 0 | 1 | 2 | 3 | 4
--- | --- | --- | --- | --- | ---
Gap | 0.8 | 0.48 | 0.288 | 0.1728 | 0.10368

The gaps are \(0.48\), \(0.288\), \(0.1728\), and \(0.10368\). The final gap is \(0.6^4=0.1296\) of the initial response. These are known values in the simulation.

### 33. Keep the shock date fixed

> **Previous**  The simulation rule gives a four-quarter response of about 0.104.  
> **Next**  How can we estimate a separate response for each future quarter?  

When the horizon changes, which date moves?

Put the shock in the first quarter. A horizon is the number of periods we move forward from that date. At horizon zero, use the outcome in the first quarter. At horizon two, use the third quarter. Which date supplies the shock in both comparisons? The first quarter. We move the outcome date while keeping the starting date fixed.

A horizon \(h\) counts periods ahead. Anchor the shock in quarter 1 of this year.

Compare the outcomes in quarter 1 at \(h=0\) and quarter 3 at \(h=2\) with that same shock.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=13&mode=class&page=33&v=9f05888e8466).

**Practice:** For a shock in quarter 1, which outcome belongs at horizon four?

**Explanation:** Move ahead four quarters. The outcome is in quarter 1 of the following year. The shock stays in the original quarter.

### 34. A local projection asks about a specified future outcome

> **Previous**  Changing the horizon changes the outcome date while the shock stays at the starting date.  
> **Next**  What does the coefficient four quarters ahead measure?  

Week 9 shifted the input dates. Now keep the shock date \(t\) fixed and move the outcome date. A local projection fits one regression for each horizon \(h\).

How would we estimate the response if we could see the shock but did not know the rule that generated inflation? Use a local projection. Fit a separate regression for each horizon.

Start at impact. Match each quarter’s shock with inflation in that same quarter. Include the previous quarter’s inflation to describe where we started.

Move the outcome forward four quarters. Keep the original shock and the earlier inflation value in place. Repeat the comparison for every starting quarter with the required data. This gives a new regression with its own coefficients and error.

Read the slope on the original shock. It measures a difference in inflation one year later. In this simulation we know the shock is independent of other innovations. In an application we would have to defend that interpretation. Does this coefficient add up all the changes over the year?

For impact, use \(h=0\). Regress today’s inflation \(\pi_t\) on the cost shock \(s_t\), earlier inflation \(\pi_{t-1}\) and an intercept.

For any horizon use \(\pi_{t+h}=a_h+b_hs_t+c_h\pi_{t-1}+u^{(h)}_{t+h}\). Each horizon has its own intercept, slopes and error.

The slope \(b_h\) compares inflation \(h\) quarters later for a one-unit difference in today’s shock, holding earlier inflation fixed.

**Practice:** A shock arrives in the second quarter of 2025. At horizon four, which quarters supply the outcome and the earlier control?

**Explanation:** The outcome is inflation in the second quarter of 2026. The earlier control remains inflation in the first quarter of 2025.

### 35. The horizon coefficient has outcome-per-shock units

> **Previous**  Each local projection moves the outcome date and keeps the shock date fixed.  
> **Next**  Which shock dates can we use if we observe only 80 quarters?  

At horizon 4 the simulation response is about 0.104 units of inflation. It refers to one quarter a year later. Adding responses from all five quarters would answer a different question.

At horizon four, the coefficient concerns inflation four quarters after the shock. It is not the sum of responses over the first four quarters. A cumulative response requires a separately defined sum, with uncertainty reflecting covariance among the estimated responses.

Write the economic sentence before calculating: a one-unit shock is associated with a fitted difference in the outcome at a specified future date, conditional on the included information. In the controlled simulation, the shock's independence supports the intended causal response. In a real application, that causal sentence needs a justified shock measure and appropriate controls.

At horizon four, the coefficient concerns inflation four quarters after the shock.

Write the economic sentence before calculating: a one-unit shock is associated with a fitted difference in the outcome at a specified future date, conditional on the included information.

### 36. Which rows disappear as the horizon grows?

> **Previous**  The horizon-four slope refers to one quarter’s inflation a year after the shock.  
> **Next**  How closely does the fitted response path follow the simulation rule?  

You have 80 consecutive quarters. A projection at horizon four pairs each current shock with inflation four quarters later.

Suppose an earlier observation supplies the first lagged control, so all 80 quarters can serve as initial dates at horizon zero. What is the last usable shock date at horizon four?

Can the horizon-zero regression use more rows? How could we compare like with like?

**Solution**

The last usable shock is in quarter 76. Horizon zero can use all 80. Restrict all horizons to the same 76 shock dates to separate horizon changes from sample changes.

### 37. Inspect the estimated path without forcing it to match the truth

> **Previous**  Quarter 76 is the last shock date with an outcome four quarters later.  
> **Next**  How can the estimated response be negative when the true one is positive?  

Compare each estimated point with the known response at the same horizon. Each regression gives its own pointwise interval for that one quarter.

The plotted points and SEs come from the Stata regressions at horizons zero through eight. The line is the known simulation response. Estimates need not equal the line in any particular generated dataset, and an individual 95% interval need not contain its true value.

This is not a reason to select a different random seed after seeing an inconvenient result. The simulation helps us learn that sampling uncertainty remains even with a correctly identified constructed shock. At longer horizons, fewer usable observations and greater unexplained variation can make the path less precise. Report that uncertainty instead of drawing a smooth curve that hides the actual estimates.

### 38. Read the horizon-four output honestly

> **Previous**  Each plotted estimate comes from its own regression and can miss the known path.  
> **Next**  Why might errors from neighboring projections move together?  

F4.inflation selects inflation four quarters ahead. The option lag(8) uses up to eight quarters for covariance. Compare the sample slope with the known response of +0.104.

The estimated horizon-four coefficient in this generated sample is -0.178, with HAC SE 0.101. The known population response is 0.8 times 0.6 to the fourth power, about 0.104. This particular point estimate is quite different from that truth.

A confidence procedure has a repeated-sample coverage property, not a promise for each sample or every horizon simultaneously. The example is deliberately retained rather than edited to obtain a visually pleasing response. Use the difference to explain uncertainty, the limits of pointwise intervals, meaning intervals for individual horizons rather than for the whole path together, and the distinction between a known simulation population and an observed research setting.

```text
. newey F4.inflation shock L.inflation, lag(8)

------------------------------------------------------------------------------
             |             Newey–West
F4.inflation | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
       shock |    -.17841   .1013114    -1.76   0.080    -.3780179    .0211979
             |
   inflation |
         L1. |   .0652363   .0710399     0.92   0.359    -.0747295    .2052021
             |
       _cons |  -.2784281   .1669179    -1.67   0.097    -.6072968    .0504406
------------------------------------------------------------------------------
```

### 39. Future-outcome errors can overlap across dates

> **Previous**  Sampling variation can put the estimate on the opposite side of zero.  
> **Next**  Which shock enters both two-quarter forecast errors?  

Suppose each two-quarter forecast error is the sum of two independent future shocks. Slide the forecast date forward by one quarter.

Consider a two-period outcome sum. At starting date t, its error contains the shocks from t plus one and t plus two. Now move the starting date one period later. Its error contains the shocks from t plus two and t plus three.

Point to the shared term. Both contain the shock at t plus two. Even if all the underlying shocks are independent, these two errors move together because they contain the same shock.

Now move the second window forward one more period. The two sums share no shock. With independent shocks, their covariance falls to zero.

The example illustrates overlap. The exact error in the inflation regression depends on that regression and its horizon.

When you choose the covariance calculation, ask which dates can share shocks at the horizon you are studying. This dependence concerns uncertainty about the response. Whether the response identifies a causal effect is a separate question about the shock and controls.

Illustration: \(w_t=v_{t+1}+v_{t+2}\)

\(w_{t+1}=v_{t+2}+v_{t+3}\): shared \(v_{t+2}\)

### 40. Where do overlapping errors come from?

> **Previous**  Forecasts made one quarter apart can be affected by the same future shock.  
> **Next**  What changes when we want an interval for the entire response path?  

A two-quarter forecast made today misses future innovations at dates \(t+1\) and \(t+2\).

A forecast made next quarter misses innovations at \(t+2\) and \(t+3\).

Which innovation can enter both forecast errors even with independent shocks?

**Solution**

Both forecasts can include the innovation at \(t+2\). Account for the resulting dependence when estimating uncertainty. Other dynamics can add further dependence.

### 41. Pointwise intervals do not cover an entire response path at the same rate

> **Previous**  Both forecasts include the shock two quarters after the first forecast date.  
> **Next**  What changes if we hold expectations fixed after a shock?  

The nine horizons use overlapping data. First imagine independent coverage events to see why nine separate intervals cannot guarantee 95% coverage for the path.

A pointwise confidence interval targets one horizon. Suppose we construct nine intervals, each with ninety five percent coverage. What is the chance that all nine cover their targets in repeated samples? If the nine coverage events were independent, we would multiply zero point nine five by itself nine times. The answer would be about sixty three percent.

In practice, nearby horizons use much of the same data. Their estimates move together, so the independence calculation is only an illustration. For a claim about the entire path, use a simultaneous confidence band. For a cumulative effect, account for the covariance between the estimates you add.

A pointwise interval covers the response at one specified horizon with the stated long-run frequency.

Nine independent coverage events
\(0.95^9\approx0.63\)

Actual horizons share observations. A simultaneous band aims to cover all the true responses together at the stated rate. For a sum, use the covariances across estimates.

### 42. Controlling a mechanism can change the response being studied

> **Previous**  Pointwise intervals alone do not give the same coverage for the whole path.  
> **Next**  How does the timing of a control affect what it can explain?  

Now leave the simulation. Suppose a cost shock changes inflation partly by changing what people expect prices to do.

Consider a new causal story for observed inflation: a shock changes expectations, and expectations help determine future inflation. This expectations variable is not part of the small simulation's specified equation. We add it here to analyze a possible control choice. It is a mediator when it carries part of the shock's total effect.

Other news may also affect expectations and future inflation. Select expectations in the graph. Doing so blocks part of the shock's mechanism and can open a path through other news because expectations are a collider on that alternative route. A smaller adjusted shock coefficient would therefore not prove that its difference is a mediated effect. The intervention target, timing, support and mediator–outcome assumptions must be stated before interpreting the adjusted comparison.

New application: expectations mediate a shock and also respond to other news.

Post-shock controls can change the target and create selection.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=13&mode=class&page=42&v=9f05888e8466). Try an available control and trace which routes open or close.

### 43. Initial information and post-shock information have different roles

> **Previous**  Expectations can carry part of the effect and also respond to other news.  
> **Next**  Which paths run through expectations after the shock?  

Compare a survey completed before a cost surprise with one completed afterward. Which could already reflect that surprise? Place both dates on the timeline.

A variable known before the shock can help account for the state of the economy that predicts both measured shocks and future outcomes. A variable changed by the shock can instead be part of its transmission. The same variable name can play different roles depending on when it is measured.

Write a time line for the shock, controls and outcome. This is especially useful when survey expectations, policy announcements and quarterly averages are recorded at different points. A regression with many controls can still target the wrong response if their timing is not aligned with the economic question.

A variable known before the shock can help account for the state of the economy that predicts both measured shocks and future outcomes.

Write a time line for the shock, controls and outcome.

### 44. DAG practice: expectations after a shock

> **Previous**  Information known before the shock can help describe the initial economy.  
> **Next**  Why might controlling for expectations open a path through other news?  

Expectations respond to the shock and influence later inflation. Trace this mechanism and the route through other news.

A shock changes expectations and future inflation. Other news affects expectations and future inflation. Explain why adding current expectations can remove a mechanism and also create an alternative route, even if the shock initially had no common cause with the news.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=13&mode=class&page=44&v=9f05888e8466). Try an available control and trace which routes open or close.

[Practice Q13.10](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=13&q=13.10)

**Practice:** A shock changes expectations and future inflation. Other news affects expectations and future inflation. Explain why adding current expectations can remove a mechanism and also create an alternative route, even if the shock initially had no common cause with the news.

### 45. DAG practice: expectations after a shock: explanation

> **Previous**  The diagram traces how both the shock and other news can shape expectations.  
> **Next**  How does a shock estimated from real data differ from a simulated one?  

Holding expectations fixed can remove part of the response to the shock.

Expectations play two roles in this diagram. First, the shock changes expectations, which then affect inflation. Conditioning on expectations blocks that part of the effect. Second, both the shock and other news influence expectations. Their arrows meet at expectations, making it a collider. Comparing observations with the same expectations can link the shock to other news that also affects inflation. The adjusted coefficient can therefore change for either reason. A smaller coefficient alone cannot tell us how much of the effect passed through expectations.

The adjusted shock coefficient therefore does not automatically identify a direct response. An observed reduction in its size is compatible with several stories. State the target, the control’s timing and the additional assumptions needed to separate mediation from selection or mediator–outcome confounding.

Expectations lie on \(s_t\rightarrow M\rightarrow\pi_{t+h}\), so conditioning on them blocks part of the shock’s response. They also form a collider on \(s_t\rightarrow M\leftarrow U\rightarrow\pi_{t+h}\). Conditioning can open the route through other news. The adjusted shock coefficient therefore does not automatically identify a direct response. An observed reduction in its size is compatible with several stories. State the target, the control’s timing and the additional assumptions needed to separate mediation from selection or mediator–outcome confounding.

### 46. Distinguish an estimated shock from a known innovation

> **Previous**  Holding expectations fixed can block one mechanism and introduce selection.  
> **Next**  How do we decide what to revise in a time-series model?  

A simulated shock was recorded when we generated it. If we instead estimate the surprise from a forecasting equation, what could still be mixed into it?

In the simulation, the independent shock is observed exactly because we generated it. In applied macroeconomics, a shock may instead be inferred from a first regression, a statistical decomposition or a separate source of economic variation. An inferred shock contains estimation uncertainty and may mix the intended innovation with other economic news.

Putting that estimated series into a response regression is a two-step procedure. Inference must consider how the first-step estimation affects the response estimate, including dependence between the steps. A suitable joint method or a resampling procedure that repeats both estimation steps on appropriately redrawn histories depends on the actual construction and target. Before choosing one, explain what intervention the shock is meant to represent and why its variation is independent of omitted future-outcome causes. We develop the outside-instrument argument in Meeting 14.

Known simulated shock: observed by construction.

Estimated empirical shock: identification and first-step uncertainty need separate arguments.

### 47. Choose among the three changes using the application

> **Previous**  A measured shock needs evidence that it isolates the intended variation.  
> **Next**  How does a one-time inflation shock differ from a permanent law change?  

The preferred response follows the diagnosed failure.

For omitted predictable dynamics, reconsider the conditional-mean equation and its timing assumptions. For a justified AR(1) error model, Prais–Winsten may offer a useful transformed estimator. For remaining weakly dependent errors under a valid coefficient model, HAC may provide an appropriate covariance estimate.

None automatically solves policy endogeneity or shock mismeasurement. Explain what changes in the coefficient target, sample and error assumptions. This gives a reader a reason to trust the method choice beyond a list of software options and keeps a technically correct calculation connected to its practical purpose.

Revise the prediction equation for missing dynamics. Use HAC for justified inference with dependent errors. Consider Prais–Winsten if a first-order error model is credible. Each choice still requires a defensible policy or shock comparison.

None automatically solves policy endogeneity or shock mismeasurement.

### 48. Compare a known response with a noisy estimate

> **Previous**  The choice depends on what the model misses and what we want to estimate.  
> **Next**  What do the quarterly interval and the monthly law estimate each tell us?  

Start with the quarterly simulation. Open a fresh log before returning to monthly accidents.

Start with the constructed quarterly inflation experiment. Compare the known response four quarters after one shock with the estimated response and its interval. What does a single miss tell you about coverage over repeated samples?

For a separate application, open the monthly accident file and declare the time variable again. Add last month's log accidents to the original equation. Allow for dependence through four months. Report the immediate law coefficient and the long run contrast for a permanent change under stability. Why is the true response unknown here?

Use lab_12.do. Compare the known response at four quarters with its estimated interval. What can one miss tell us about coverage?

[Practice Q13.3](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=13&q=13.3)

**Practice:** Monthly accidents under a permanent law. Reopen traffic.csv, declare the monthly date and add lagged log accidents to the original controls. With a four-month covariance window, compare the immediate and stable long-run log contrasts.

### 49. Compare a known response with a noisy estimate: explanation

> **Previous**  The cost shock occurs once, while the law stays in force over time.  
> **Next**  What new comparisons become possible when we follow several units over time?  

Use Week 11’s permanent-change formula for the monthly law contrast. Divide \(0.065212\) by \(1-0.332658\) using unrounded estimates.

Four quarters after the shock, the true response in the simulation is positive, about one tenth. Our estimate is negative, about minus zero point one eight. The standard error is about one tenth. The approximate confidence interval runs from minus zero point three eight to positive zero point zero two. Does it include the true response? Look at its upper endpoint. Even that endpoint falls short of the truth.

A coverage statement concerns repeated samples, so a particular estimated response can have the wrong sign and a particular interval can miss the truth. The displayed result has not been replaced with its theoretical target. The independent shock is known by construction in this experiment. Observed macroeconomic work still needs a credible shock measure, appropriate dated controls and justified inference.

The real-data dynamic fit uses 107 months: the lag coefficient is 0.332658 and the law impact coefficient is 0.065212. The model-implied long-run log contrast is 0.097719 (approximate delta-method SE 0.019357). It assumes stability and a defensible exogenous permanent input change. HAC does not repair endogeneity from an invalid lagged-outcome specification.

Quarterly inflation, one shock. At four quarters the true 0.10368 lies above the estimated upper limit near 0.02. One miss cannot measure repeated-sample coverage.

Monthly accidents, permanent law. Here the lag coefficient is \(0.332658\) and the law coefficient is \(0.065212\).

Stable-model long-run log contrast \(0.097719\), approximate SE \(0.019357\).

### 50. From time-series methods to repeated units and instruments

> **Previous**  The quarterly interval misses the truth, while the law contrast assumes stability.  
> **Week 14**  What do tax changes within a state tell us about traffic deaths?  

Our accident data followed one place over time. What if we could follow many states and compare each state with itself?

We have distinguished three responses to a time-series problem: revise the conditional mean, model the error process for estimation, or preserve the coefficient calculation and revise its covariance estimate. Horizon regressions use the same distinctions when outcomes overlap across dates.

The next meeting adds repeated units and instruments. Panel transformations remove specified stable factors, while an instrument proposes a different source of regressor variation. Each method brings its own identifying conditions.

Repeated observations can help account for stable differences between states. An instrument offers another source of variation when the input and error may be related.

## Appendix

Further examples, practice and technical derivations for study after class.

### 51. HAC estimates covariance of regressor-error scores across dates

> **In class**  Repeated observations let us separate stable unit differences from changes.  
> **Next**  What happens if the accident study uses eight months instead of four?  

Optional matrix form. Let \(x_t\) list the inputs including a constant and \(u_t\) be the error. Assume a stationary series, zero mean products, invertible \(Q\) and the averaging and normal limits from Week 11.

For a time-series regression, define the regressor-error product vector s t as the regressor vector x t multiplied by the model error u t. The long-run covariance sums covariance of these vectors across all date separations, when that sum and the required limit approximation are well defined. With Q equal to the limiting regressor second moment, the coefficient covariance is approximately Q inverse times this long-run covariance times Q inverse, divided by T.

A Newey–West estimate uses fitted residuals, a finite lag window and weights that taper with lag distance. Here bandwidth means the number of lagged cross-products kept in that window. Its consistency requires suitable exogeneity, moments, dependence and bandwidth conditions. Changing the lag choice changes which empirical cross-date products contribute. It does not remove an omitted cause or automatically guarantee accurate inference in a short persistent sample.

\(s_t=x_tu_t\) is the regressor-error product and \(Q=E[x_tx_t\prime]\) in the stationary setup.

\(S=\sum_{h=-\infty}^\infty\operatorname{Cov}(s_t,s_{t-h})\), when this long-run covariance exists.

Approximate coefficient covariance: \(Q^{-1}SQ^{-1}/T\).

Newey–West estimates a weighted, truncated version using fitted residuals.

### 52. Choose an uncertainty statement for repeated months

> **Previous**  The covariance formula uses products of regressors and errors at different dates.  
> **Next**  How much does widening the window change the law coefficient’s standard error?  

Run lab_11.do. Keep the equation and dates fixed for conventional, robust and Newey–West fits. Bandwidth here means the largest time gap used for covariance. Which column should change?

Run lab_11.do. Confirm that conventional, robust and Newey–West fits retain the same law coefficient. Compare their SEs and approximate intervals. Explain why a smaller robust SE is possible, why four lags means four months here, and what none of these uncertainty options can establish about law adoption.

Change the Newey–West bandwidth from four to eight months without changing the conditional-mean model or observations. Verify the identical coefficient and compare the SEs. Write and run your own commands, then save the code, execution log and an explanation in your own words. The independent practice file is a worked reference.

[Practice Q13.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=13&q=13.2)

**Practice:** Change the Newey–West bandwidth from four to eight months without changing the conditional-mean model or observations. Verify the identical coefficient and compare the SEs. Keep your commands, log, output and interpretation.

### 53. Choose an uncertainty statement for repeated months: explanation

> **Previous**  Keeping the same equation and dates isolates the change in the covariance window.  
> **Next**  What problem does each of the three methods address?  

Changing the uncertainty calculation leaves the same least-squares coefficient in place.

Compare the three intervals. They share the same center because the sample and the regression stayed fixed. Only the standard errors changed. The conventional standard error is about zero point zero one four. Allowing unequal variances gives about zero point zero one two. Including dependence over four months gives about zero point zero one nine. Multiply each by one point nine six to find the corresponding margin of error.

A robust SE can be smaller because its covariance estimate responds to the actual relationship between regressor leverage and error spread. Four covariance lags are four months in this monthly dataset. The option does not add four regressors. HAC allows a specified treatment of remaining time dependence under suitable conditions, while none of these choices makes law adoption exogenous or removes omitted dynamics from the conditional mean.

The common law coefficient remains 0.095453 on 108 months. The four- and eight-month HAC SEs are 0.018898 and 0.021580. The bandwidth changes the covariance estimate, not the list of regressors or the causal adoption argument.

Approximate 95% intervals: conventional \([0.0676,0.1234]\), robust \([0.0712,0.1197]\), four-lag HAC \([0.0584,0.1325]\).

HAC SE, four versus eight months: \(0.018898\) versus \(0.021580\).

The bandwidth changes estimated uncertainty, not the conditional-mean regressors.

### 54. Exit check: connect the model, estimate and SE

> **Previous**  The standard error rises from about 0.0189 to 0.0216 in this sample.  
> **Next**  Which part of the accident regression does Newey–West preserve?  

Explain the three choices as responses to different empirical concerns.

Explain why the same fitted law coefficient can have three different standard errors. The conventional formula assumes the stated equal-variance and independence conditions. Heteroskedasticity-robust inference allows unequal spread but does not automatically allow time dependence. The Newey–West calculation adds weighted covariance information across nearby dates under its own conditions.

Give the calendar meaning of four covariance lags for monthly data, and state whether any new predictor was added. Then write one connected paragraph reporting the fitted magnitude, its uncertainty and the evidence needed for a causal policy comparison.

This completes the time-series block. We have also compared adding a justified lag and fitting a Prais–Winsten error transformation. Use the practice to explain which operation changes which part of the analysis. Meeting 14 turns to repeated units, difference in differences and instruments.

Same equation/sample → same OLS coefficient.

Different justified covariance calculations → potentially different intervals.

A policy effect still needs an assignment argument.

**Practice:** In one paragraph, compare adding a lag, using Newey–West and fitting Prais–Winsten. Interpret lag(4) for this dataset.

**Explanation:** Adding a lag changes the mean equation and may change the sample and coefficients. Newey–West keeps OLS coefficients on the same equation and sample, while changing their estimated covariance. lag(4) here reaches four months. Prais–Winsten uses an AR(1) error model to transform the fit and may change coefficients and SEs. None of these changes, by itself, creates an exogenous policy comparison.

### 55. Recall what HAC preserves

> **Previous**  None of the three methods alone establishes why a law took effect.  
> **Next**  Which outcome belongs in a projection four quarters ahead?  

An uncertainty adjustment does not add predictors.

Newey–West retains the OLS coefficient on the same equation and sample while changing its estimated covariance. Adding a lagged outcome changes the equation and usually the usable sample. Prais–Winsten uses an error-process model to transform the fit and can change coefficients and SEs.

Before comparing the results, say which concern motivates each operation. If an omitted lag helps explain current accidents, a mean-model change may be relevant. If the mean model is credible but errors remain dependent, a covariance adjustment may suffice for that part of the problem. An endogenous policy variable requires a separate identification response.

Newey–West retains the OLS coefficient on the same equation and sample while changing its estimated covariance.

Before comparing the results, say which concern motivates each operation.

**Practice:** A colleague gets a different slope after using Newey–West. What two things should you check first?

**Explanation:** Compare the regression inputs and the dates actually used. On the same rows and equation, changing the covariance calculation preserves the least squares slope.

### 56. A horizon

> **Previous**  On the same data, Newey–West retains the least squares coefficients.  
> **Next**  What would make that four-quarter comparison causal?  

Mark the shock date first and count forward in quarters.

In quarterly local projections \(Y_{t+h}=a_h+b_h\,shock_t+\text{controls}+u_{t+h}\), what does \(b_4\) describe?

Keep the shock date fixed and move the outcome date forward by h observation periods. Translate those periods into quarters.

[Practice Q13.7](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=13&q=13.7)

**Practice:** In quarterly local projections \(Y_{t+h}=a_h+b_h\,shock_t+\text{controls}+u_{t+h}\), what does \(b_4\) describe?

### 57. A horizon: explanation

> **Previous**  The horizon counts quarters forward from the date of the shock.  
> **Next**  How many years does the simulation’s eight-lag window span?  

An impulse response traces how an outcome changes over time after one specified shock.

It describes the outcome association or response four quarters, one year, after a unit shock, conditional on the specification. A causal impulse-response interpretation requires valid shock identification and controls. The regression form alone does not provide it.

It describes the outcome association or response four quarters, one year, after a unit shock, conditional on the specification. A causal impulse-response interpretation requires valid shock identification and controls. The regression form alone does not provide it.

### 58. A HAC lag has calendar meaning

> **Previous**  A causal response requires a credible shock measure and appropriate controls.  
> **Next**  Does a smaller shock coefficient prove that expectations carry the effect?  

The same number describes different windows at different frequencies.

The simulation uses quarterly data and Newey–West lag eight, allowing contributions through eight quarters, or two years. The accident example used monthly data with lag four, a four-month window. These are not interchangeable adjustments.

The appropriate window depends on the dependence structure and the asymptotic justification, and a finite-sample analysis should inspect plausible choices. A longer window is not automatically more conservative or more accurate. Also remember that lag selection in the covariance calculation does not add regressors to the horizon equation.

The simulation uses quarterly data and Newey–West lag eight, allowing contributions through eight quarters, or two years.

The appropriate window depends on the dependence structure and the asymptotic justification, and a finite-sample analysis should inspect plausible choices.

### 59. Mediation is not proven

> **Previous**  Eight quarterly lags allow for dependence up to two years apart.  
> **Next**  What else could account for the change in the shock coefficient?  

What else could explain a smaller coefficient after adding a proposed mechanism?

A shock coefficient becomes smaller after adding current expectations. Does this prove that expectations mediate the causal effect?

Trace the mediated route and the route through other news. A coefficient difference alone cannot tell which mechanism produced the change.

[Practice Q13.8](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=13&q=13.8)

**Practice:** A shock coefficient becomes smaller after adding current expectations. Does this prove that expectations mediate the causal effect?

### 60. Mediation is not proven: explanation

> **Previous**  The observed change in the coefficient calls for an explanation of the pathway.  
> **Week 14**  What do tax changes within a state tell us about traffic deaths?  

A smaller coefficient alone cannot establish how a shock reached the outcome.

No. It is consistent with a mediation story but may reflect confounding, post-treatment conditioning, endogeneity or other specification changes. State the target and the assumptions under which conditioning has a direct-effect interpretation.

No. It is consistent with a mediation story but may reflect confounding, post-treatment conditioning, endogeneity or other specification changes. State the target and the assumptions under which conditioning has a direct-effect interpretation.

## Worked example · Does the policy conclusion survive?

**Class slide 13**  Use a new monthly policy estimate to isolate the effect of changing the standard error.

A monthly regression estimates a policy coefficient of 0.4. For the same regression the usual standard error is 0.15. A Newey–West standard error allowing for dependence is 0.25.

Will both approximate 95% intervals exclude zero?

The fitted policy coefficient stays the same. Accounting for dependence across months widens this interval enough to include zero.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=13&slide=7&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  What stays the same across all three accident regressions?
