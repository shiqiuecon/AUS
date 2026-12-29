# 10. Time series: functional form, indexes and calendar patterns

Choose units, trends and calendar controls for a dated policy comparison.

## Full class

### 01. What do the units and calendar controls change?

> **Week 9**  We dated the traffic laws and their lags. Now consider what else changes with the calendar.  
> **Next**  How much growth does a five-point rise in a price index represent?  

Suppose reported accidents rise as fuel prices rise. Has driving become more expensive relative to other goods? Start with what prices buy. Then ask how recurring travel patterns enter the law comparison.

The monthly traffic model is our continuing application. Before interpreting its coefficients, we need to distinguish the measurement scale from the time pattern included in the equation. An index compares a level with a base period. A log difference describes a ratio. Trend and seasonal terms describe particular calendar patterns.

We use those ideas to translate a fitted time-series result and to ask which changes the calendar controls can explain. Neither a base-year rescaling nor a high R squared settles the causal question about a dated policy. The model still needs an argument about other events occurring at the same time.

Measurement: levels, logs, indexes and purchasing power.

Calendar specification: trends, seasonality and dated indicators.

### 02. An index number compares a level with a base period

> **Previous**  The measurement scale and calendar controls answer different questions.  
> **Next**  How can we turn three basket costs into a price index?  

In Week 7 we compared a new price with its starting price. Now give the starting period a value of 100. An index of 125 means the price level is 25% above that base.

A dated monetary series can rise because quantities or prices change. An index number expresses a level relative to a chosen base period. Divide the current level by its base-period level and multiply by 100. The base value is therefore 100. An index of 125 means that the indexed level is 25 percent above its base.

A price index summarizes a specified basket of prices. It does not measure every household's exact cost of living. Changing the base rescales the index without changing its proportional growth rates. An increase from 120 to 125 is five index points but about 4.17 percent, because the percentage change divides by the starting 120. Distinguish those units before using an index in a regression.

The base-period price level \(P_0\) sets the scale of the index \(I_t=100\,P_t/P_0\).

\(120\rightarrow125:\quad100(125/120-1)\approx4.17\%\).

Index points and percentage changes answer different questions.

### 03. Construct the index before using it

> **Previous**  The rise from 120 to 125 is about 4.17% because we start at 120.  
> **Next**  Which changes survive a shift in the base year?  

A fixed basket costs 250 in the base year, 275 a year later and 330 in the third year.

Divide each cost by 250 and multiply by 100.

Compare the last two years in index points and percent.

Year | 1 | 2 | 3
--- | --- | --- | ---
Basket cost | 250 | 275 | 330
Index | 100 | ? | ?

**Solution**

Year | 1 | 2 | 3
--- | --- | --- | ---
Basket cost | 250 | 275 | 330
Index | 100 | 110 | 132

The index is 100, 110 and 132. It rises 22 index points in the last year. The growth rate is \(22/110=0.20\), or 20%.

### 04. What happens if the base year changes?

> **Previous**  The last increase is 22 index points, or 20% of the starting value.  
> **Next**  How much can the new income buy at base-period prices?  

Make the second year the new base. Start with the original series 100, 110 and 132.

Divide each index by 110 and multiply by 100.

Which quantities depend on the base?

Year | 1 | 2 | 3
--- | --- | --- | ---
First base | 100 | 110 | 132
Second base | ? | 100 | ?

**Solution**

Year | 1 | 2 | 3
--- | --- | --- | ---
First base | 100 | 110 | 132
Second base | 90.91 | 100 | 120

The new series is approximately 90.91, 100 and 120. The last change is now 20 index points. The percentage increase is still 20 percent.

### 05. Convert nominal money to a common purchasing-power scale

> **Previous**  Rebasing changes index points but preserves the percentage increase.  
> **Next**  What if monthly pay rises just as fast as the cost of the basket?  

Nominal income is money received at current prices. Real income measures what that money buys at base-period prices. Deflating income converts the first measure into the second.

Nominal income is the amount recorded in money. Real income expresses what it can buy on a chosen price scale. To convert to base-period prices, divide the recorded amount by the price index divided by one hundred. This conversion is called deflation.

In the example, income goes from 100 to 110 thousand dirhams, and the price index goes from 100 to 125. Prices in the index are now 1.25 times their base-period level. To get real income, divide 110 by 1.25. The result is 88 thousand base-period dirhams. The recorded income rises ten percent while its purchasing power falls twelve percent on this price scale.

Choose an index that matches the goods or income in your question. Give its base period when reporting the real amount.

Divide the nominal amount \(Y_t^N\) by the price index relative to 100 to get the real amount \(Y_t^R=Y_t^N/(I_t/100)\).

Example: \(110/1.25=88\), compared with base-period real income \(100\).

Choose an index suited to the economic quantity and state the base year.

[Practice Q10.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=10&q=10.2)

**Practice:** First convert 110 at a price index of 125 to base-period income. Then try a different case. Nominal income and all prices rise 10% together. If spending in real terms depends only on purchasing power, predict real and nominal spending.

**Explanation:** The first answer is 110 divided by 1.25, or 88. In the second case purchasing power stays fixed. Real spending is unchanged, so nominal spending rises 10%.

### 06. Did the raise buy more goods?

> **Previous**  With prices up 25%, income of 110 buys what 88 bought at the start.  
> **Next**  How much purchasing power do we gain if pay rises 10% and prices rise 8%?  

Use a price index with base 100. Salary is measured in currency units per month.

A price index rises from one hundred to one hundred and twenty.

A salary that rises from five thousand to six thousand buys the same basket as before.

Divide the new salary by one point two to express it in the purchasing power of the first year.

The basket now costs \(120/100=1.20\) times as much.

Salary rises by the same factor, \(6000/5000=1.20\).

In base-year purchasing power, \(6000/1.20=5000\).

### 07. Can nominal growth exceed real growth?

> **Previous**  Pay rising from 5,000 to 6,000 keeps pace with a 20% price increase.  
> **Next**  How do we recover exact index growth from a log difference?  

Nominal income rises by 10 percent and prices rise by 8 percent.

The income multiplier is 1.10. Each unit of the basket now costs 1.08 times as much.

Calculate real income growth exactly and compare it with subtracting rates.

**Solution**

Real income grows by \(100(1.10/1.08-1)\approx1.85\%\). Subtracting the two growth rates gives an approximate real growth rate of 2%.

### 08. Recover growth from a log difference

> **Previous**  Dividing the two growth factors gives a real increase of about 1.85%.  
> **Next**  How should spending respond when income and prices rise together?  

An index moves from 110 to 132. Let \(\Delta\log I_t=\log I_t-\log I_{t-1}\).

Combine the two logarithms and compute the difference.

Why is multiplying the log difference by 100 only approximate here?

**Solution**

The log change is \(\log(1.2)\approx0.1823\). Multiplying by 100 gives 18.23. Exact percentage growth is \(100[\exp(0.1823)-1]\approx20\).

### 09. A nominal-real restriction is a testable statement about coefficients

> **Previous**  A log difference of about 0.1823 corresponds to 20% growth.  
> **Next**  Why does the price coefficient depend on the income coefficient?  

If nominal income \(W\) and prices \(P\) rise 10% together, what must nominal spending \(C\) do to preserve real spending? Here \(P=I/100\).

Suppose nominal income and every price rise by ten percent. Pause before opening the activity. Predict the change in purchasing power. If real spending depends only on real income, what should happen to nominal spending?

Let C stand for nominal spending. Let W stand for nominal income. To get the price factor P, divide the price index by one hundred. Divide both amounts by P. Expand each log ratio as a difference and move log P to the right. The slopes are beta and one minus beta.

Fit a model with separate slopes and test whether they sum to one. Under that restriction nominal spending rises ten percent and real spending stays fixed. Use the covariance between the estimates in the test.

Use \(\log(C/P)=\log C-\log P\) and the same rule for real income. If only purchasing power matters, \(\log C-\log P=a+\beta(\log W-\log P)+u\).

\(\log C=a+\beta\log W+(1-\beta)\log P+u\). The income and price coefficients sum to one. If both rise 10%, nominal spending must rise 10% to keep real spending unchanged.

In an unrestricted nominal equation, test \(H_0:b_W+b_P=1\).

[Test purchasing power](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=10&mode=class&page=9&v=9f05888e8466). Predict the change in real spending first. Then vary the sum of the two slopes.

**Practice:** If the income slope is 0.7, what price slope would keep the prediction consistent with unchanged purchasing power?

**Explanation:** The price slope must be \(1-0.7=0.3\). Testing this restriction requires the uncertainty of the sum, including the covariance between the two estimates.

### 10. Where does the coefficient on prices come from?

> **Previous**  If only purchasing power matters, the two nominal slopes must sum to one.  
> **Next**  Does a fitted slope sum of 1.08 contradict the purchasing power model?  

Take the real spending equation with income elasticity \(b\). All values are positive.

Expand \(\log(C/P)=a+b\log(W/P)+u\) into separate log terms.

Move the price term from the left to the right. Which two coefficients must add to one?

**Solution**

We obtain \(\log C=a+b\log W+(1-b)\log P+u\). Equal percentage increases in nominal income and prices leave predicted real spending unchanged.

### 11. How would we test for money illusion?

> **Previous**  Expanding the log ratios gives a price slope of one minus the income slope.  
> **Next**  What happens to a log regression if we change the index base?  

Money illusion means responding to changes in money amounts even when purchasing power stays fixed. Here we test one implication of a model based on purchasing power alone.

The nominal spending regression gives income and price slopes of 0.72 and 0.36. The standard error of their sum is 0.05, allowing for time dependence.

Test whether the slopes sum to one. Use a two-sided 5% test and the large-sample normal cutoff of 1.96.

**Solution**

The statistic is \((1.08-1)/0.05=1.6\). We cannot reject the restriction. This leaves room for departures too small to detect with these data.

### 12. What does rebasing do to a log regression?

> **Previous**  The sum is 1.6 standard errors above one in this example.  
> **Next**  Log differences describe growth whatever the base. What does monthly growth in accidents look like?  

A price index is rescaled from \(P_t\) to \(P_t^*=cP_t\) for a positive constant \(c\).

Start from a fitted equation \(a+b\log P_t\).

Rewrite it using the new index without changing any prediction.

**Solution**

The new line is \((a-b\log c)+b\log P_t^*\). With an unrestricted intercept the slope is unchanged. A change of base should not create a new behavioral effect.

### 13. A trend is a gradual time pattern

> **Previous**  An unrestricted intercept absorbs the change in the log price scale.  
> **Next**  Does a fixed yearly increase in the count imply a fixed growth rate?  

Accidents were already rising before the law. Should we compare the next observation with last month or with the continuation of that rise? Let \(A_t\) count accidents in month \(t\).

Suppose accidents were rising before the traffic law. Even without the law, next month might already have a higher count. What path would we expect the series to follow?

A deterministic trend gives us one possible path using the date alone. In this equation the input is the month number. Each new month adds the same amount to fitted log accidents.

Apply the log conversion from Week Seven. Take the exponential of the monthly slope, subtract one and multiply by a hundred. That gives the exact percentage change in the fitted count on the original scale.

For a slope of zero point zero one, the increase is about one percent each month. More driving could explain it. Changes in reporting could also explain it. Before attributing any break to a law, ask whether a straight trend describes the earlier months well.

A deterministic trend is a predictable function of the date. For a straight trend in log accidents, \(\log A_t=a+gt+u_t\). The intercept is \(a\), the monthly log change is \(g\), and \(u_t\) is the remaining deviation.

From \(t\) to \(t+1\) the fitted log change is \(g\). Convert each fitted log back to a count by taking its exponential. The percentage change is \(100[\exp(g)-1]\%\).

If \(g=0.01\), the fitted count grows by about 1% per month. Predicting the arithmetic mean also requires information about the errors.

**Practice:** With a monthly log slope of 0.01, is the fitted increase over 12 months exactly 12%?

**Explanation:** The log change is \(12(0.01)=0.12\). On the original scale the change is \(100[\exp(0.12)-1]\approx12.75\%\).

### 14. Does a straight line imply a constant growth rate?

> **Previous**  A straight trend in logs implies a constant proportional change in the fit.  
> **Next**  How does a steady log trend translate into growth over a decade?  

A fitted count is \(\widehat Y_t=100+5t\), with time in years.

Compare growth from year 0 to 1 and from year 10 to 11.

How could we specify constant proportional growth instead?

**Solution**

The increases are both five units. Growth is 5 percent and about 3.33 percent. A straight trend in log levels gives a constant ratio of successive exponentiated fitted values.

### 15. How quickly would a log trend compound?

> **Previous**  Adding five each year gives smaller percentage gains as the count grows.  
> **Next**  Could two series move together just because both have rising trends?  

Take \(\widehat{\log Y_t}=a+0.02t\) with time in years.

Move ahead one year and then ten years. Subtract the fitted log levels first.

Convert both differences back to percentage changes.

**Solution**

One year gives \(100(e^{0.02}-1)\approx2.02\) percent. Ten years give \(100(e^{0.20}-1)\approx22.14\) percent. Growth compounds over the horizon.

### 16. Can a calendar explain apparent comovement?

> **Previous**  An annual log increase of 0.02 gives about 22.14% growth over ten years.  
> **Next**  Why remove the trend from both the outcome and the input?  

In a constructed economy, income is \(100+2t+v_t\) and house prices are \(50+3t+w_t\). The two deviations have no systematic relation.

Both series have a predictable part fixed by the date, called a deterministic trend. Describe the scatter before and after removing those parts.

Which variation would a regression with a time trend use?

**Solution**

The levels can move together simply because time advances. A regression including a trend uses deviations from the fitted trends in both series. Unrelated deviations supply no systematic slope.

### 17. Why remove the trend from both series?

> **Previous**  Income and prices may rise together even if their deviations are unrelated.  
> **Next**  How can we distinguish a recurring July peak from gradual growth?  

Use the Week 4 residual calculation on the same income and house price series. This time the control is the calendar date. What remains after removing each trend?

Fit each on an intercept and time over identical dates. Save the two residual series.

Which regression reproduces the input coefficient from the model with a trend?

**Solution**

Regress the outcome residuals on the input residuals. This is the partialing-out argument from Week 4. Removing only the outcome trend generally leaves the wrong denominator.

### 18. Seasonality repeats at the same part of the year

> **Previous**  Regressing one set of deviations on the other recovers the adjusted slope.  
> **Next**  How would you count observations and seasons in nine years of monthly data?  

Imagine traffic peaks each July. A seasonal indicator is 1 in every July and 0 in other months. A trend can still let one July differ from the next.

Seasonality is a recurring calendar pattern, such as travel or weather conditions that differ across months. With an intercept, eleven month indicators compare February through December with January. Including all twelve would create an exact linear dependence with the intercept.

Start with a steady upward trend. Add a jump every July. Those three peaks belong to the same calendar month. Remove that recurring July effect, and the original trend remains.

These effects need not be the same as a gradual trend. The trend compares the sequence across years, while month indicators allow a repeated annual pattern. A seasonal outcome plot does not by itself prove that the regression errors are serially correlated: the model may explain that seasonal component. We will examine remaining residual dependence separately.

January is the reference category

Eleven recurring month indicators, not 108 unique date indicators

### 19. Frequency and season

> **Previous**  Month indicators can capture July peaks while the trend tracks growth.  
> **Next**  Why does a model for 108 months use only eleven month indicators?  

Count observations and distinct months of the year separately.

Suppose we observe one total each month, from January nineteen eighty one through December nineteen eighty nine. How many observations do we have? With an intercept, why do we include only eleven month indicators?

Translate each lag into calendar time using the observation frequency. A month effect repeats annually. A linear trend does not repeat.

**Practice:** An accident dataset runs monthly from January 1981 through December 1989. How many observations are there, and why use eleven month indicators with an intercept?

### 20. Frequency and season: explanation

> **Previous**  The traffic records span January 1981 through December 1989.  
> **Next**  How do we compare February and March if January is the reference?  

With an intercept, one month provides the reference for the other eleven.

There are \(9\times12=108\) observations. Eleven indicators compare months with an omitted reference month. Including all twelve plus an intercept creates exact collinearity. Their purpose is seasonal adjustment, not causal identification by itself.

There are \(9\times12=108\) observations. Eleven indicators compare months with an omitted reference month. Including all twelve plus an intercept creates exact collinearity. Their purpose is seasonal adjustment, not causal identification by itself.

### 21. How many monthly indicators do we need?

> **Previous**  With an intercept, one month serves as the reference for the other eleven.  
> **Next**  Which columns change when we advance the calendar by one month?  

Use a simple example in levels with January as the reference. February’s coefficient is 4 and March’s is \(-2\).

Compare February with March at fixed values of the other regressors.

What goes wrong if we also add a January indicator?

**Solution**

February is six units higher than March. The twelve indicators sum to the constant, so their separate coefficients and the intercept cannot all be determined.

### 22. Build one month of the law model

> **Previous**  Subtracting the two month coefficients gives their fitted seasonal gap.  
> **Next**  Which calendar and economic terms enter the traffic law model?  

Start in January 1981. The seat belt indicator first turns on in January 1986. The speed law indicator turns on in May 1987.

Before we read a long equation, build one row of the traffic file. The first month is January of nineteen eighty one. January of nineteen eighty six is month sixty one. The seat belt law indicator has just turned on. The speed law indicator is still zero. January is our reference month, so all eleven seasonal indicators are zero. Now move to February. Which of those columns changes? Try going back to the previous January instead. Can matching the same month of the year remove every change other than the law?

January 1986 is month 61. The belt law code is 1 and the speed law code is 0. January is the reference month, so all eleven seasonal codes are 0.

February 1986 is month 62. Only the February seasonal code switches to 1. The law codes stay the same.

**Practice:** Compare January 1985 with January 1986. Have we isolated a change in belt law status?

**Explanation:** The month of the year matches and only the belt law switches among the two laws. The time counter also rises by 12. Unemployment and the weekend measure may change too.

### 23. Write the policy model with its calendar controls

> **Previous**  Seasonal indicators repeat every year. The time counter and the two law indicators follow their own calendars.  
> **Next**  How could a law’s launch differ from its continuing impact?  

\(B_t\) and \(S_t\) mark the belt and speed laws. \(W_t\) is the file’s weekend measure, recorded as 12 to 15 per month.

Start on the left. Capital A counts accidents in month t. We take the log of that count. On the right, lowercase a is the intercept. The next term is a linear trend. Now look at the sum. It starts in February because January is the reference month. In March, only the March indicator equals one. Its coefficient gives the fitted March difference relative to January, holding the trend and the other inputs fixed.

Now find the policy and economic inputs. B marks the seat-belt law and S marks the speed law. Uppercase U is unemployment. W is the weekend measure in the file. In 107 of the 108 months it matches the number of Fridays, Saturdays and Sundays combined. We use the recorded values. Lowercase u is the remaining error, so keep the two U's separate.

The belt-law coefficient compares months with the law in force to months without it, holding the stated controls fixed. To claim a policy effect, also explain why this specification gives a credible comparison with the accident path that would have occurred without the law.

\(\log A_t=a+gt+\sum_{m=2}^{12}\gamma_mM_{mt}+bB_t+cS_t+dU_t+fW_t+u_t\)

The month indicator \(M_{mt}\) equals one in month \(m\). January is the reference month.

Uppercase \(U_t\) denotes unemployment. Lowercase \(u_t\) denotes the regression error.

[Practice Q10.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=10&q=10.1)

**Practice:** Before reading the law estimates, choose a trend for accidents without the law. What pre-law evidence would make you change it?

**Explanation:** Plot the log counts before adoption and compare the same months across years. A steady rise supports trying a straight trend. A bend or a break before the law calls that baseline into question.

### 24. Did a law shift one month or every later month?

> **Previous**  The model includes a trend, months, unemployment and weekend days.  
> **Next**  What if the trend changes when the law takes effect?  

A law begins in month 25. Code a pulse as one only in month 25 and a step as one from month 25 onward.

Write both columns for months 24, 25, 26 and 27.

Which term would model a temporary publicity campaign? Which models a continuing shift?

Month | 24 | 25 | 26 | 27
--- | --- | --- | --- | ---
Pulse | ? | ? | ? | ?
Step | ? | ? | ? | ?

**Solution**

Month | 24 | 25 | 26 | 27
--- | --- | --- | --- | ---
Pulse | 0 | 1 | 0 | 0
Step | 0 | 1 | 1 | 1

The pulse is \((0,1,0,0)\) and the step is \((0,1,1,1)\). Including both allows an extra launch-month change above the continuing level shift.

### 25. Did the law also change the slope?

> **Previous**  A pulse marks just the launch month and a step stays on after launch.  
> **Next**  How fast did fitted log accidents rise before we added the law indicators?  

Use a hypothetical outcome in levels. The model includes time \(t\), a step \(D_t\) starting at 25 and \((t-25)D_t\).

Suppose the coefficients on the last two terms are \(-4\) and \(-0.5\).

Compare with continuation of the old trend at month 25 and month 31.

**Solution**

At launch the gap is \(-4\). Six months later it is \(-4-0.5(6)=-7\). Centering time at launch makes the step coefficient the initial gap.

### 26. Inspect the calendar-only regression

> **Previous**  A change in slope lets the gap grow or shrink after the initial shift.  
> **Next**  How do we check all eleven seasonal coefficients in the full model?  

Return to monthly log accidents. Start with a trend and month indicators alone. The table shows selected rows.

The calendar-only log-accident trend is 0.00275 per month. The month coefficients describe fitted differences from January after accounting for that trend. Read their scale as log differences rather than changes in accident counts.

This baseline helps us see what the policy model is adding. It does not establish that the trend has captured every changing influence or that seasonal differences are fixed permanently. Compare the time plot with the model's assumptions and consider whether a sudden event or changing seasonal pattern could remain outside the equation.

**Practice:** What does a monthly log trend of 0.00275 imply with the seasonal indicator held fixed?

**Explanation:** The exponentiated trend rises by \(100[\exp(0.00275)-1]\), about 0.275% per month.

```text
. regress logacc trend i.month

------------------------------------------------------------------------------
      logacc | Coefficient  Std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
       trend |   .0027471   .0001611    17.06   0.000     .0024274    .0030669
             |
       _cons |   10.46857   .0190028   550.90   0.000     10.43084    10.50629
------------------------------------------------------------------------------
```

### 27. A seasonal joint test asks about the whole pattern

> **Previous**  Calendar terms alone give a monthly log trend of about 0.00275.  
> **Next**  What can we learn from one small February coefficient?  

Use the Week 5 joint test. With January as the base, testparm tests all eleven month slopes together, holding the trend, both laws, unemployment and weekend measure fixed. The robust option here allows unequal spread but leaves serial dependence unaddressed.

The null for a seasonal joint test is that all eleven calendar-month coefficients are zero, conditional on the other regressors. The alternative is that at least one contributes a difference. This is not the same as selecting whichever month has the largest t statistic.

The testparm command tests that group of coefficients. Here the regression includes the trend, month indicators, unemployment, both laws and the recorded weekend measure. That regression used heteroskedasticity-robust covariance. Its F value is about 10.29, with eleven restrictions and 91 residual degrees of freedom. The displayed zero p-value is rounded, not literally zero.

This test allows unequal error spread under its sampling assumptions. It has not yet allowed residual dependence across months. To make an inference that allows such dependence, fit the intended model with a justified time-series covariance estimate and test the same restrictions using that covariance. The joint-test idea is the same. Its uncertainty calculation must match the application.

```text
. testparm i.month

 ( 1)  2.month = 0
 ( 2)  3.month = 0
 ( 3)  4.month = 0
 ( 4)  5.month = 0
 ( 5)  6.month = 0
 ( 6)  7.month = 0
 ( 7)  8.month = 0
 ( 8)  9.month = 0
 ( 9)  10.month = 0
 (10)  11.month = 0
 (11)  12.month = 0

       F( 11,    91) =   10.29
            Prob > F =    0.0000
```

### 28. Does one quiet month establish no seasonality?

> **Previous**  The test checks all eleven month coefficients at once.  
> **Next**  What does the adjusted seat belt coefficient actually describe?  

Keep the full traffic model. Suppose the report discusses only February.

Write the complete null of no seasonal differences in the conditional mean.

Which result should the report cite?

**Solution**

Use a joint test of all eleven month coefficients, with an uncertainty calculation suitable for the series. One comparison with January cannot settle the full calendar pattern.

### 29. Read the adjusted accident regression

> **Previous**  Comparing February with January leaves the other months untested.  
> **Next**  How would we interpret a negative law coefficient in a separate log model?  

Now read the law and unemployment rows from that same fit. Week 9 distinguished counts from rates. Here the outcome is log total recorded accidents. What denominator would a risk per driver require?

The seat-belt-law coefficient is 0.095, and the unemployment coefficient is -0.021. Both are from the stated log-accident equation with trend, seasonal indicators and observed controls. A positive law coefficient here concerns total reported accidents, not a finding that safety equipment causes fatal injuries.

The result raises useful applied questions. Could travel, risk behavior, enforcement or reporting have changed near adoption? Does the time pattern represent the data adequately? Which dependence remains in the residuals? A surprising sign should prompt those checks rather than a new outcome definition or a search for a preferred specification.

**Practice:** Does a positive beltlaw coefficient imply that wearing a seat belt increases the risk of death?

**Explanation:** The outcome is the total number of recorded accidents. The regression measures neither fatalities nor individual risk, and reporting could have changed.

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

### 30. What does a negative log coefficient mean?

> **Previous**  It describes recorded accident counts, which differ from injury risks.  
> **Next**  Could a reporting change explain a hypothetical July jump in accidents?  

In a constructed log-count regression, a law indicator has coefficient \(-0.08\). Compare two fitted log counts with the calendar terms fixed.

Compute the ratio after exponentiating.

What is the exact percentage difference? What else is needed for a claim about expected counts?

**Solution**

The ratio is \(e^{-0.08}\approx0.9231\), a decline of about 7.69 percent. A mean-count interpretation also requires a suitable adjustment for the log-error distribution.

### 31. A date indicator can mix several simultaneous changes

> **Previous**  A coefficient of −0.08 means the exponentiated fit falls about 7.69%.  
> **Next**  What might explain a drop in accidents after a safety law?  

The July example is hypothetical. The animation asks whether reporting changed. The graph asks whether earlier accidents and economic conditions affected adoption.

Imagine that a new traffic law and a new reporting system both start in July. Even if driving stays exactly the same, more accidents may appear in the records. A July indicator for the season cannot separate two changes that began on the same date.

Suppose recorded accidents rise from a hundred to a hundred and ten. Could reporting alone explain the increase? Yes, if ten more accidents enter the records. But accidents on the old reporting basis could even fall to ninety-five, with fifteen extra reports. Both stories fit the same total.

Look at the diagram for a proposed explanation. Earlier accidents and economic conditions may affect both adoption and later accidents. Toggle the proposed history and economic controls separately. Trace which backdoor route closes each time. A calendar date by itself cannot account for these prior causes.

To report a causal result, say what would have happened to accidents without the law and what evidence supports that path. In some settings, a comparable region or a credible rule determining adoption gives more information than a longer series from one region.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=10&mode=class&page=31&v=9f05888e8466). Try an available control and trace which routes open or close.

### 32. Before–after is not enough

> **Previous**  Extra reports can hide a decline in accidents on the old reporting basis.  
> **Next**  What accident path would let us assess the law’s effect?  

Try a separate case where accidents fall. What other change at the same date could explain the decline?

Accidents fall after a road-safety law. Why is this not yet evidence of its causal effect?

Describe the accident path that would have occurred under the specified no-law policy. Ask whether another change at adoption could explain the observed difference.

**Practice:** Accidents fall after a road-safety law. Why is this not yet evidence of its causal effect?

### 33. Before–after is not enough: explanation

> **Previous**  We observe the accident path under the law and need a comparison for it.  
> **Next**  Can two prices with the same usual drift respond differently to a surprise?  

The missing comparison is what accidents would have been in those same months without the law.

Traffic volume, seasonality, fuel prices, enforcement, reporting or other policies may also change. A defensible causal comparison must rule out relevant counterfactual changes. Adding a trend is useful only insofar as its assumptions are credible.

Traffic volume, seasonality, fuel prices, enforcement, reporting or other policies may also change. A defensible causal comparison must rule out relevant counterfactual changes. Adding a trend is useful only insofar as its assumptions are credible.

### 34. What remains after removing the trend?

> **Previous**  We need evidence about those same months under a policy without the law.  
> **Next**  Why can a straight trend fail to explain a wandering series?  

Can two prices with the same usual drift respond differently to a surprise?

Imagine two prices that usually rise by one dollar each month. A surprise raises both by five dollars today. One price returns to its old trend tomorrow. The other stays five dollars above it. Subtract the old trend from both. Only the second still carries the full surprise. A rising line alone cannot tell us whether a shock lasts.

Each normally rises by one dollar a month. A surprise adds five dollars today.

Tomorrow price A returns to its old trend. Price B remains five dollars above its old trend.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=10&mode=class&page=34&v=9f05888e8466).

**Practice:** After subtracting the old trend, what are tomorrow’s deviations for A and B?

**Explanation:** A is back on trend, so its deviation is zero. B still exceeds the trend by five dollars. The example concerns the effect of this one shock.

### 35. A linear trend does not remove every nonstationary process

> **Previous**  Removing a predictable drift can leave a persistent shock in the remaining series.  
> **Next**  Would adding a squared time term establish what happens without the law?  

In the two price paths, subtracting the same rising line left different patterns. What happens when a new surprise arrives every month?

The first price returned to its old path. The second kept the entire surprise. What if it also keeps every new surprise?

Subtract the predictable calendar trend. That removes the regular increase of one dollar per month. It leaves the surprises.

Now imagine each new deviation equals the last deviation plus a fresh independent shock. This is a simple random walk. Start at zero and give each shock mean zero and variance one.

After one month the variance is one. After twelve months we have added twelve independent shocks, so the variance is twelve. The mean is still zero. Because the spread changes with the date, the process is nonstationary. Next week we will ask what happens when only part of each surprise survives.

A deterministic trend can be removed by subtracting its fitted calendar pattern. The remaining fluctuations can still be related over time.

In a simple random walk, \(Y_t=Y_{t-1}+u_t\). Start from a fixed value. Each shock \(u_t\) is independent with mean zero and variance 1.

After one month the variance is 1. After twelve it is 12. A changing variance makes this process nonstationary, even though its mean stays fixed.

**Practice:** Would subtracting a known straight line from this random walk make its variance constant?

**Explanation:** No. Subtracting a fixed number at a date changes its mean. The variance at that date is unchanged.

### 36. Would a flexible trend settle the causal question?

> **Previous**  A fixed trend cannot remove the lasting impact of accumulated surprises.  
> **Next**  How would you isolate the role of the trend in the traffic estimate?  

A plotted series bends before a policy starts. Compare a straight time trend with a model that also contains \(t^2\).

At year \(t\), one year changes the square by \(2t+1\).

Explain what the extra term can capture and what it cannot establish.

**Solution**

It permits the background slope to vary. A different extrapolation after adoption can change the fitted policy gap. Neither trend proves how the series would have evolved without the law.

### 37. Interpret the traffic-law coefficient with its timing

> **Previous**  A curved trend changes the projected path and needs evidence too.  
> **Next**  How sensitive is the fitted law difference to the assumed time path?  

Use lab_09.do and traffic.csv. Verify the date range and 108 observations. Convert the seat belt coefficient into an exact percentage difference in the exponentiated fit. Why could that difference reflect something besides the law?

Run lab_09.do using traffic.csv. Verify the monthly date range and sample size. Translate the seat-belt-law coefficient into an exact percentage contrast in exponentiated fitted log accidents. Explain why the trend and month controls do not establish that the law caused this contrast.

Refit the traffic model without its linear trend, retaining the same month controls, other regressors and 108 months. Compare the law slopes and explain the changed time-path assumption. Write and run your own commands, then save the code, execution log and an explanation in your own words. The independent practice file is a worked reference.

**Practice:** Refit the traffic model without its linear trend, retaining the same month controls, other regressors and 108 months. Compare the law slopes and explain the changed time-path assumption. Keep your commands, log, output and interpretation.

### 38. Interpret the traffic-law coefficient with its timing: explanation

> **Previous**  The exercise keeps the same 108 months and changes only the trend term.  
> **Next**  How should we handle a law that starts partway through a month?  

Return to Week 7. For the law indicator the fitted percentage contrast is \(100[\exp(0.095453)-1]\approx10.02\%\).

Count the months from January nineteen eighty one to December nineteen eighty nine. There are nine full years, or one hundred and eight months. To interpret the seat belt coefficient, take the exponential of the unrounded estimate, subtract one and multiply by one hundred. The fitted difference on the exponentiated scale is about ten percent. The outcome is total recorded accidents. We have no measure here of deaths or accidents per kilometer driven.

The result compares law states after accounting for the specified trend, seasonal pattern and other included variables. Adoption could coincide with unmeasured enforcement, reporting, exposure or other policy changes. Controlling for the calendar addresses the pattern represented by those controls. A causal statement needs a credible argument about the remaining counterfactual accident path, rather than relying on the law indicator's p-value.

The law slope is 0.095453 with a trend and 0.130158 without it. These are log-accident associations under different time specifications. A more attractive sign or p-value is not a reason to select the counterfactual trend.

The law coefficient is \(0.095453\) with a trend and \(0.130158\) without one.

Same 108 months and remaining regressors.

The models impose different time-path assumptions.

Omitting the trend assumes no separate steady growth after accounting for the other inputs. A later law indicator can then pick up some of that growth.

### 39. Reconstruct the timing before defending the estimate

> **Previous**  Dropping the trend raises the seat belt slope from 0.095 to 0.130.  
> **Next**  When could seasonal indicators absorb the entire policy change?  

Print the month before each law indicator changes and the first month under the new rule.

Check the outcome units, month indicators and first date coded as exposed.

If enforcement began halfway through the first month, what sensitivity check would you propose?

**Solution**

In these data the seat belt indicator first switches on in January 1986 and the speed law indicator in May 1987. For partial exposure, compare the original coding with a start in the first full month. Keep the sample and other controls fixed.

### 40. When could calendar controls absorb the entire policy?

> **Previous**  Starting exposure in the first full month gives a check on timing.  
> **Next**  How much policy variation remains after adjusting for the calendar?  

Suppose the file covers only one January through December. A policy begins in July.

Fit an intercept and eleven month indicators first.

Can a July-onward step have a separate coefficient? What changes with several years?

**Solution**

The step equals the sum of July through December indicators in that year. Repeated calendar months before and after a one-time adoption can separate the two patterns.

### 41. Which time comparison remains after adjustment?

> **Previous**  With just one year, the month indicators can reproduce a July policy step.  
> **Next**  What should the transportation office hear about the fitted difference?  

Return to the 108 months. For the seat belt law the other controls include unemployment, the speed law and the weekend measure.

Regress the law indicator on the trend, calendar terms and other included controls. Inspect the remaining variation.

What would very small residual variation imply for the estimated law coefficient?

**Solution**

There is little independent timing variation left. The estimate may be sensitive to the chosen trend or a few dates. Examine both the slope and its uncertainty across credible specifications.

### 42. Write the evidence in three sentences

> **Previous**  With little variation left, a few dates can drive the law estimate.  
> **Next**  What should we check after accounting for calendar patterns?  

The transportation office asks about the seat belt law.

Report the fitted comparison in its correct units. State the calendar pattern assumed in constructing it.

Add a competing explanation and a source of evidence. How would you put those points into three sentences?

**Solution**

With the seat belt law in force, the exponentiated fit for recorded accidents is about 10% higher. It assumes a linear trend in log accidents and recurring month effects, with unemployment, the speed law and weekend days held fixed. Travel volume could also have changed, so I would check traffic counts before attributing the difference to the law.

### 43. From calendar controls to persistence

> **Previous**  Report the fitted gap, the assumed trend and a competing explanation.  
> **Week 11**  When do the effects of a shock fade, and when do they accumulate?  

Ask whether the pattern stays stable, how long shocks last and whether the past still helps predict the error.

The time index, measurement scale, trend and seasonal controls specify the comparison being estimated. A date indicator can capture several simultaneous changes, so its coefficient alone does not establish a policy effect.

Next we study stationarity, persistence and dynamic completeness. These ideas help us judge whether the chosen time-series model represents a stable relationship and whether useful past information remains in its error.

After allowing for calendar patterns, how much can we still learn from the history of the series?

## Appendix

Further examples, practice and technical derivations for study after class.

### 44. Record the time-series specification in words

> **In class**  Past information may still help predict errors in the fitted time series.  
> **Week 11**  When do the effects of a shock fade, and when do they accumulate?  

Dates and frequency are part of reproducibility.

A useful description gives the date range, monthly frequency, outcome scale, policy coding, trend and seasonal controls. It states how gaps and lags are handled and which observations are lost when lagged terms are added. Another analyst should be able to reproduce the same sample and equation.

Then explain the proposed economic comparison and its main uncertainty and identification conditions. This is more useful than reporting only a command name or a number of observations. In a time-series setting, the time structure is part of what the model means, not a formatting detail appended after estimation.

A useful description gives the date range, monthly frequency, outcome scale, policy coding, trend and seasonal controls.

Then explain the proposed economic comparison and its main uncertainty and identification conditions.

**Practice:** Could a reader reconstruct the seasonal comparison if you reported only that the data were monthly?

**Explanation:** Give January 1981 through December 1989, January as the reference, the log count outcome, both law dates, the trend, the remaining controls and the uncertainty method.

## Worked example · Can a raise buy less?

**Class slide 5**  Apply the price index to a paycheck. Compare what the two salaries can buy.

Annual pay rises from 50,000 to 54,000 dollars. A price index rises from 100 in the base year to 120.

Does purchasing power rise or fall?

Prices rose faster than pay. Divide the new salary by the price index relative to the base year to see what the worker can buy.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=10&slide=3&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  What if monthly pay rises just as fast as the cost of the basket?
