# 10. Time series: functional form, indexes and calendar patterns

Choose units, trends and calendar controls for a dated policy comparison.

## Core lesson

### 01. What do the units and calendar controls change?

The monthly traffic model is our continuing application. Before interpreting its coefficients, we need to distinguish the measurement scale from the time pattern included in the equation. An index compares a level with a base period. A log difference describes a ratio. Trend and seasonal terms describe particular calendar patterns.

We use those ideas to translate a fitted time-series result and to ask which changes the calendar controls can explain. Neither a base-year rescaling nor a high R squared settles the causal question about a dated policy. The model still needs an argument about other events occurring at the same time.

Measurement: levels, logs, indexes and purchasing power.

Calendar specification: trends, seasonality and dated indicators.

### 02. An index number compares a level with a base period

A value of 125 on a base-100 index means 25 percent above its base.

A dated monetary series can rise because quantities or prices change. An index number expresses a level relative to a chosen base period. Divide the current level by its base-period level and multiply by 100. The base value is therefore 100. An index of 125 means that the indexed level is 25 percent above its base.

A price index summarises a specified basket of prices. It does not measure every household's exact cost of living. Changing the base rescales the index without changing its proportional growth rates. An increase from 120 to 125 is five index points but about 4.17 percent, because the percentage change divides by the starting 120. Distinguish those units before using an index in a regression.

The base-period price level \(P_0\) sets the scale of the index \(I_t=100\,P_t/P_0\).

\(120\rightarrow125:\quad100(125/120-1)\approx4.17\%\).

Index points and percentage changes answer different questions.

### 03. Convert nominal money to a common purchasing-power scale

Deflation separates a monetary level from the price scale used to express it.

Nominal income is the amount recorded in money. Real income expresses what it can buy on a chosen price scale. To convert to base-period prices, divide the recorded amount by the price index divided by one hundred. This conversion is called deflation.

In the example, income goes from 100 to 110 thousand dirhams, and the price index goes from 100 to 125. Prices in the index are now 1.25 times their base-period level. To get real income, divide 110 by 1.25. The result is 88 thousand base-period dirhams. The recorded income rises ten percent while its purchasing power falls twelve percent on this price scale.

Choose an index that matches the goods or income in your question. Give its base period when reporting the real amount.

Divide the nominal amount \(Y_t^N\) by the price index relative to 100 to get the real amount \(Y_t^R=Y_t^N/(I_t/100)\).

Example: \(110/1.25=88\), compared with base-period real income \(100\).

Choose an index suited to the economic quantity and state the base year.

[Practice Q10.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=10&q=10.2)

**Practice:** First convert 110 at a price index of 125 to base-period income. Then try a different case. Nominal income and all prices rise 10% together. If spending in real terms depends only on purchasing power, predict real and nominal spending.

**Explanation:** The first answer is 110 divided by 1.25, or 88. In the second case purchasing power stays fixed. Real spending is unchanged, so nominal spending rises 10%.

### 04. A nominal-real restriction is a testable statement about coefficients

If nominal income \(W\) and prices \(P\) rise 10% together, what must nominal spending \(C\) do to preserve real spending? Here \(P=I/100\).

Suppose nominal income and every price rise by ten percent. Pause before opening the activity. Predict the change in purchasing power. If real spending depends only on real income, what should happen to nominal spending?

Let C stand for nominal spending. Let W stand for nominal income. To get the price factor P, divide the price index by one hundred. Divide both amounts by P. Expand each log ratio as a difference and move log P to the right. The slopes are beta and one minus beta.

Fit a model with separate slopes and test whether they sum to one. Under that restriction nominal spending rises ten percent and real spending stays fixed. Use the covariance between the estimates in the test.

\(\log(C/P)=a+\beta\log(W/P)+u\).

\(\log C=a+\beta\log W+(1-\beta)\log P+u\).

In an unrestricted nominal equation, test \(H_0:b_W+b_P=1\).

[Test purchasing power](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=10&slide=4&v=a58ec2690004). Predict the change in real spending first. Then vary the sum of the two slopes.

### 05. A trend is a gradual time pattern

\(A_t\) counts accidents in month \(t\). The trend coefficient \(g\) is the fitted log change per month.

A deterministic linear trend is a fitted change at a constant rate as the time index increases. In a level outcome, its coefficient is in outcome units per period. In a log outcome, it describes a constant log change per period, approximately a percentage rate for small coefficients.

This is one way to represent gradual changes in exposure, population or reporting, but it does not measure each mechanism separately. A trend control is therefore a modelling assumption. It can help separate a gradual pattern from a policy-date shift only insofar as that pattern is adequately represented by the chosen function.

\(\log A_t=a+gt+u_t\)

Small-change interpretation: about \(100g\)% per month

### 06. Seasonality repeats at the same part of the year

Use a reference month to avoid redundant indicators.

Seasonality is a recurring calendar pattern, such as travel or weather conditions that differ across months. With an intercept, eleven month indicators compare February through December with January. Including all twelve would create an exact linear dependence with the intercept.

Start with a steady upward trend. Add a jump every July. Those three peaks belong to the same calendar month. Remove that recurring July effect, and the original trend remains.

These effects need not be the same as a gradual trend. The trend compares the sequence across years, while month indicators allow a repeated annual pattern. A seasonal outcome plot does not by itself prove that the regression errors are serially correlated: the model may explain that seasonal component. We will examine remaining residual dependence separately.

January is the reference category

Eleven recurring month indicators, not 108 unique date indicators

### 07. Write the policy model with its calendar controls

\(B_t\) and \(S_t\) mark the belt and speed laws. \(W_t\) is the file’s weekend measure, recorded as 12 to 15 per month.

Start on the left. Capital A counts accidents in month t. We take the log of that count. On the right, lowercase a is the intercept. The next term is a linear trend. Now look at the sum. It starts in February because January is the reference month. In March, only the March indicator equals one. Its coefficient gives the fitted March difference relative to January, holding the trend and the other inputs fixed.

Now find the policy and economic inputs. B marks the seat-belt law and S marks the speed law. Uppercase U is unemployment. W is the weekend measure in the file. In 107 of the 108 months it matches the number of Fridays, Saturdays and Sundays combined. We use the recorded values. Lowercase u is the remaining error, so keep the two U's separate.

The belt-law coefficient compares months with the law in force to months without it, holding the stated controls fixed. To claim a policy effect, also explain why this specification gives a credible comparison with the accident path that would have occurred without the law.

\(\log A_t=a+gt+\sum_{m=2}^{12}\gamma_mM_{mt}+bB_t+cS_t+dU_t+fW_t+u_t\)

The month indicator \(M_{mt}\) equals one in month \(m\). January is the reference month.

Uppercase \(U_t\) denotes unemployment. Lowercase \(u_t\) denotes the regression error.

[Practice Q10.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=10&q=10.1)

**Practice:** Before reading the law estimates, choose a trend for accidents without the law. What pre-law evidence would make you change it?

### 08. Inspect the calendar-only regression

Understand the baseline before adding policy variables.

The calendar-only log-accident trend is 0.00275 per month. The month coefficients describe fitted differences from January after accounting for that trend. Read their scale as log differences rather than changes in accident counts.

This baseline helps us see what the policy model is adding. It does not establish that the trend has captured every changing influence or that seasonal differences are fixed permanently. Compare the time plot with the model's assumptions and consider whether a sudden event or changing seasonal pattern could remain outside the equation.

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

### 09. A seasonal joint test asks about the whole pattern

The test concerns the eleven month indicators together. The regression also includes the recorded weekend measure.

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

### 10. Read the adjusted accident regression

Connect the coefficient with the actual outcome and controls.

The seat-belt-law coefficient is 0.095, and the unemployment coefficient is -0.021. Both are from the stated log-accident equation with trend, seasonal indicators and observed controls. A positive law coefficient here concerns total reported accidents, not a finding that safety equipment causes fatal injuries.

The result raises useful applied questions. Could travel, risk behaviour, enforcement or reporting have changed near adoption? Does the time pattern represent the data adequately? Which dependence remains in the residuals? A surprising sign should prompt those checks rather than a new outcome definition or a search for a preferred specification.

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

### 11. A date indicator can mix several simultaneous changes

Suppose both enforcement and reporting changed in July. What would accidents have looked like without the law?

Imagine that a new traffic law and a new reporting system both start in July. Even if driving stays exactly the same, more accidents may appear in the records. A July indicator for the season cannot separate two changes that began on the same date.

Suppose recorded accidents rise from a hundred to a hundred and ten. Could reporting alone explain the increase? Yes, if ten more accidents enter the records. But accidents on the old reporting basis could even fall to ninety-five, with fifteen extra reports. Both stories fit the same total.

Look at the diagram for a proposed explanation. Earlier accidents and economic conditions may affect both adoption and later accidents. Toggle the proposed history and economic controls separately. Trace which backdoor route closes each time. A calendar date by itself cannot account for these prior causes.

To report a causal result, say what would have happened to accidents without the law and what evidence supports that path. In some settings, a comparable region or a credible rule determining adoption gives more information than a longer series from one region.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=10&slide=11&v=a58ec2690004). Try an available control and trace which routes open or close.

### 12. A linear trend does not remove every nonstationary process

In a simple random walk, each new shock changes the level permanently. A fixed trend cannot absorb those surprises.

A straight time trend assumes a predictable drift of a constant amount per period. A nonstationary process has statistical features that change with the calendar, such as a growing variance. Some series instead accumulate unexpected changes. If a new disturbance permanently changes the level each month, the path can wander far above or below any fitted straight line. Subtracting a deterministic trend does not remove this accumulation.

We introduce stationarity and a random-walk model in the next meeting to describe the distinction precisely. For now, inspect the time plot and ask whether deviations appear to fade or remain. A calendar control addresses only the pattern it represents. It does not by itself justify treating the remaining observations as independent or interpreting a law indicator as the effect of a policy intervention.

A fixed calendar drift and accumulated unexpected changes are different mechanisms.

Inspect whether deviations fade before relying on a trend regression.

### 13. Interpret the traffic-law coefficient with its timing

Remove only the linear trend. Keep the same months and the same seasonal controls.

Run lab_09.do using traffic.csv. Verify the monthly date range and sample size. Translate the seat-belt-law coefficient into an exact percentage contrast in exponentiated fitted log accidents. Explain why the trend and month controls do not establish that the law caused this contrast.

Refit the traffic model without its linear trend, retaining the same month controls, other regressors and 108 months. Compare the law slopes and explain the changed time-path assumption. Write and run your own commands, then save the code, execution log and an explanation in your own words. The independent practice file is a worked reference.

**Practice:** Refit the traffic model without its linear trend, retaining the same month controls, other regressors and 108 months. Compare the law slopes and explain the changed time-path assumption. Keep your commands, log, output and interpretation.

### 14. Interpret the traffic-law coefficient with its timing: explanation

Return to Week 7. For the law indicator the fitted percentage contrast is \(100[\exp(0.095453)-1]\approx10.02\%\).

Count the months from January nineteen eighty one to December nineteen eighty nine. There are nine full years, or one hundred and eight months. To interpret the seat belt coefficient, take the exponential of the unrounded estimate, subtract one and multiply by one hundred. The fitted difference on the exponentiated scale is about ten percent. The outcome is total recorded accidents. We have no measure here of deaths or accidents per kilometre driven.

The result compares law states after accounting for the specified trend, seasonal pattern and other included variables. Adoption could coincide with unmeasured enforcement, reporting, exposure or other policy changes. Controlling for the calendar addresses the pattern represented by those controls. A causal statement needs a credible argument about the remaining counterfactual accident path, rather than relying on the law indicator's p-value.

The law slope is 0.095453 with a trend and 0.130158 without it. These are log-accident associations under different time specifications. A more attractive sign or p-value is not a reason to select the counterfactual trend.

The law coefficient is \(0.095453\) with a trend and \(0.130158\) without one.

Same 108 months and remaining regressors.

The models impose different time-path assumptions.

### 15. From calendar controls to persistence

Ask whether the pattern stays stable, how long shocks last and whether the past still helps predict the error.

The time index, measurement scale, trend and seasonal controls specify the comparison being estimated. A date indicator can capture several simultaneous changes, so its coefficient alone does not establish a policy effect.

Next we study stationarity, persistence and dynamic completeness. These ideas help us judge whether the chosen time-series model represents a stable relationship and whether useful past information remains in its error.

From calendar controls to persistence

## Appendix

Further examples, practice and technical derivations for study after the core lesson.

### 16. Frequency and season

Count observations and distinct months of the year separately.

Suppose we observe one total each month, from January nineteen eighty one through December nineteen eighty nine. How many observations do we have? With an intercept, why do we include only eleven month indicators?

Translate each lag into calendar time using the observation frequency. A month effect repeats annually. A linear trend does not repeat.

**Practice:** An accident dataset runs monthly from January 1981 through December 1989. How many observations are there, and why use eleven month indicators with an intercept?

### 17. Frequency and season: explanation

With an intercept, one month provides the reference for the other eleven.

There are \(9\times12=108\) observations. Eleven indicators compare months with an omitted reference month. Including all twelve plus an intercept creates exact collinearity. Their purpose is seasonal adjustment, not causal identification by itself.

There are \(9\times12=108\) observations. Eleven indicators compare months with an omitted reference month. Including all twelve plus an intercept creates exact collinearity. Their purpose is seasonal adjustment, not causal identification by itself.

### 18. Before–after is not enough

Name another change that could have reduced accidents around the date of the law.

Accidents fall after a road-safety law. Why is this not yet evidence of its causal effect?

Describe the accident path that would have occurred under the specified no-law policy. Ask whether another change at adoption could explain the observed difference.

**Practice:** Accidents fall after a road-safety law. Why is this not yet evidence of its causal effect?

### 19. Before–after is not enough: explanation

The missing comparison is what accidents would have been in those same months without the law.

Traffic volume, seasonality, fuel prices, enforcement, reporting or other policies may also change. A defensible causal comparison must rule out relevant counterfactual changes. Adding a trend is useful only insofar as its assumptions are credible.

Traffic volume, seasonality, fuel prices, enforcement, reporting or other policies may also change. A defensible causal comparison must rule out relevant counterfactual changes. Adding a trend is useful only insofar as its assumptions are credible.

### 20. Record the time-series specification in words

Dates and frequency are part of reproducibility.

A useful description gives the date range, monthly frequency, outcome scale, policy coding, trend and seasonal controls. It states how gaps and lags are handled and which observations are lost when lagged terms are added. Another analyst should be able to reproduce the same sample and equation.

Then explain the proposed economic comparison and its main uncertainty and identification conditions. This is more useful than reporting only a command name or a number of observations. In a time-series setting, the time structure is part of what the model means, not a formatting detail appended after estimation.

A useful description gives the date range, monthly frequency, outcome scale, policy coding, trend and seasonal controls.

Then explain the proposed economic comparison and its main uncertainty and identification conditions.

## Worked example · Can a raise buy less?

Annual pay rises from 50,000 to 54,000 dollars. A price index rises from 100 in the base year to 120.

Does purchasing power rise or fall?

Prices rose faster than pay. Divide the new salary by the price index relative to the base year to see what the worker can buy.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=10&slide=3&v=a58ec2690004&study=0d990f4ed824#example)
