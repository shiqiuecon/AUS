# 07. Functional form, indicators and prediction

Choose a specification for a realistic comparison and check whether it predicts well.

## Full class

### 01. Do prices differ by the same amount or the same percent?

> **Week 6**  A large sample estimates a slope precisely only under suitable conditions. We still have to choose its units.  
> **Next**  Which retail records can we use, and how do we measure income?  

Compare the same retail records in dollars and percentages. How much does the choice of scale matter for soda prices?

Suppose you are comparing soda prices in two areas with different family incomes. Should your result be in dollars or in percent? Does the answer change when the income difference is large? We will use the same retail observations to see what levels, logs and a curved relationship imply.

We then allow two district groups to have different staffing slopes. The same idea of a fitted comparison also helps us describe changes in mortgage denial probability. We finish by judging predictions on districts held out of fitting. Across these tasks, start by naming the quantity you need to report, then choose an equation and an evaluation that answer that question.

### 02. Define the observation and the usable sample

> **Previous**  The question determines which price difference we want to report.  
> **Next**  What does the straight line predict for a $10,000 income difference?  

Each row links a soda price to local median family income. Keep the 401 records with positive values of both variables.

The file contains retail-price records linked to local median family income. A median is the middle value when values are ordered. It differs from the arithmetic mean. Its five variables do not establish that each row is a unique geographic area, so we describe the observed records rather than claim one independent observation per postcode. The working sample contains 401 records with positive, observed price and income values.

Price is measured in dollars. Income is measured in dollars and is also scaled into units of ten thousand dollars for a readable level coefficient. This rescaling changes a coefficient's numerical units without changing fitted prices. Taking logs instead changes the shape and interpretation of the fitted relationship.

\(X=\text{income}/10{,}000\)

Outcome: medium soda price, in dollars

### 03. A level–level model has a constant unit slope

> **Previous**  The 401 usable records have positive prices and positive incomes.  
> **Next**  How can a difference in logs tell us a price ratio?  

Levels are the original measurements before taking logs. Price \(P\) is in dollars and one income unit \(X\) is 10,000 dollars. A slope of 0.009 means 0.9 cents per unit.

In the level model, price equals an intercept plus beta times income measured in ten-thousand-dollar units. The coefficient is 0.009. A ten-thousand-dollar income difference therefore corresponds to about nine-tenths of one cent in fitted price.

That is a small dollar difference even when a statistical test detects a relationship. For another feasible comparison, multiply the slope by the income difference in the correct scaled units. This model assumes the same slope across the observed income range. The assumption is about the shape of the fitted comparison, not proof that changing income would cause prices to follow it.

\(\widehat P=a+bX\)

\(\Delta\widehat P=b\Delta X\)

```text
. regress sprice inc10, vce(robust)

------------------------------------------------------------------------------
             |               Robust
      sprice | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
       inc10 |   .0090733   .0031523     2.88   0.004     .0028761    .0152705
       _cons |   1.002219   .0157154    63.77   0.000     .9713236    1.033114
------------------------------------------------------------------------------
```

### 04. A logarithm expresses a proportional scale

> **Previous**  The line predicts about 0.9 cent more per soda for each extra $10,000.  
> **Next**  What happens when we log the price but leave income in dollars?  

The price of a soda rises from 2 dollars to 2.20. Would a twenty-cent increase mean the same thing for a four-dollar item?

If two stores raise their prices by twenty cents, which customers see a bigger percentage increase?

Divide by the starting price. At two dollars the increase is ten percent. At four dollars it is only five percent. Comparing dollar changes alone hides that difference.

Use the log rule from Week Two. Subtracting the two log prices gives the log of their ratio. For the soda, the ratio is one point one. Its log is about zero point zero nine five three.

To get back to the ratio, use the exponential. Subtract one and multiply by a hundred to recover ten percent. Using the log change directly gives about nine and a half percent. Keep those two answers separate when you read the next regression.

The same 20 cents means \(0.20/2=10\%\) for the first item and \(0.20/4=5\%\) for the second.

Use the log rule from Week 2. For the soda, \(\log(2.20)-\log(2)=\log(1.10)\approx0.09531\).

Undo the log to get a ratio. \(100[\exp(0.09531)-1]\approx10\%\). The shortcut of multiplying the log change by 100 gives about 9.53%.

**Practice:** Which price change would give the four-dollar item the same log change as the soda?

**Explanation:** A rise of 40 cents gives a price of 4.40 dollars. Both prices are then multiplied by 1.10.

### 05. A log–level model gives a proportional outcome contrast

> **Previous**  Taking the exponential of a log difference gives the original ratio.  
> **Next**  How close is a log change of 0.08 to an 8% increase?  

Only price \(P\) is logged. An income increase of 10,000 dollars is one unit of \(X\). How do we turn the fitted log difference back into a percentage?

First calculate the change on the scale we fitted. Only price is logged. If income changes by delta X units, the fitted log price changes by b times delta X. Check the units before substituting. When income is recorded in ten-thousand-dollar units, a ten-thousand-dollar increase is one unit.

Exponentiate that log difference to get the ratio of the two exponentiated fits. Subtract one, then multiply by one hundred to get the exact percentage contrast. For a small log change, one hundred times b times delta X is a useful approximation. If X is a zero-or-one indicator, the change from zero to one also goes through the exact formula. When you convert a fitted log price back to dollars, which average price do you get?

\(\widehat{\log P}=a+bX\) The fitted log price changes by \(b\Delta X\).

\(100\{\exp(b\Delta X)-1\}\) This is the exact percent change in the two exponentiated fits.

### 06. Exact log change

> **Previous**  A given income increase implies a fixed percent change in fitted price.  
> **Next**  How do we recover the exact percentage from a log change?  

An indicator, also called a dummy, switches from 0 to 1 when the policy applies. The exponentiated fit is the prediction obtained by raising \(e\) to the fitted log outcome.

In a log-outcome model, a policy dummy has coefficient 0.08. Give the usual approximate percentage contrast and the exact multiplicative contrast in the fitted exp(linear predictor).

Convert the fitted log difference to a ratio with the exponential, then subtract one and multiply by 100. Name the prediction quantity.

**Practice:** A policy indicator has a coefficient of 0.08 in a log outcome regression. Give the approximate and exact percentage changes in the exponentiated fit. What does that fit measure?

### 07. Exact log change: explanation

> **Previous**  The policy example asks for both an approximation and an exact ratio.  
> **Next**  Which average do we get by taking the exponential of the mean log price?  

Exponentiating the log difference gives the exact proportional change on the fitted scale.

Approximate: +8%. Exact: \(100[\exp(0.08)-1]=8.3287\%\). This is a contrast in the exponentiated fitted log outcome. A conditional-mean claim in outcome levels additionally needs a justified retransformation treatment of the error distribution.

The shortcut gives 8%. The exact change is \(100[\exp(0.08)-1]\approx8.33\%\). To predict an ordinary average in original units we also need to know how outcomes vary around the log fit.

### 08. Which average does a log fit describe?

> **Previous**  A log change of 0.08 means an increase of about 8.33% on the fitted scale.  
> **Next**  What if we log income and keep price in dollars?  

Two sodas cost 1 and 9 dollars. The arithmetic mean adds prices and divides by two. The geometric mean takes the square root of their product.

Take two equally likely positive prices, one and nine. Their arithmetic mean is five. Their logs are zero and about 2.197, whose average is about 1.099. Exponentiating that average gives three, not five. This is the geometric mean: the exponential of the average log.

A regression for the mean log price therefore does not automatically predict the arithmetic mean price when exponentiated. Our percentage translations initially describe ratios of exponentiated fitted log values. If the outcome distributions in two comparison groups differ only by a common multiplicative factor, that ratio also gives the ratio of arithmetic means. More generally, we must account for the remaining log-error distribution. Keep this distinction in mind as we compare the functional forms. We return to its formula after the worked contrasts.

Arithmetic mean: \((1+9)/2=5\)

Exponentiated mean log: \(\exp\{(\log1+\log9)/2\}=3\)

State which prediction quantity is being compared.

### 09. A level–log model gives a level outcome contrast

> **Previous**  Prices of $1 and $9 have a geometric mean of $3 and an arithmetic mean of $5.  
> **Next**  How do we interpret a slope when both variables are in logs?  

Log income \(X\) but keep the outcome in its original units. If income rises by 10%, multiply \(b\) by \(\log(1.10)\) to get the fitted change in those units.

Now keep the outcome in levels and log the regressor. A proportional increase from X to 1.1X changes the fitted outcome by b log(1.1). For a small one-percent increase in X, the fitted level change is approximately b divided by one hundred.

The outcome units remain dollars, points or whatever its original definition specifies. They do not become percent merely because one regressor is logged. For a substantial proposed income change, use the exact log ratio of new to old income. This avoids an interpretation that quietly treats a large change as a tiny local movement.

\(\widehat Y=a+b\log X\)

\(\Delta\widehat Y=b\log(X_1/X_0)\)

If \(b=0.20\) dollars, a 10% income increase gives \(0.20\log(1.10)\approx0.019\) dollars, about 1.9 cents.

### 10. A log–log slope is an elasticity

> **Previous**  A fixed percentage rise in income now gives a fixed dollar difference.  
> **Next**  How would you use an elasticity for a 10% price increase?  

An elasticity measures a percent response per 1% increase. If the price elasticity of demand is \(-0.7\), a 1% price increase goes with about 0.7% less fitted quantity. How close is this rule for a 10% increase?

Now take logs on both sides. The slope is the elasticity. It tells us the approximate percentage change in the fitted outcome for a one percent increase in the input. Suppose the price elasticity of demand is minus zero point seven. If price rises by one percent, fitted quantity falls by about seven tenths of one percent. The minus sign tells us the direction.

For a finite change, divide the new input by the old input, then raise the ratio to power b. For a ten-percent price rise, that is 1.1 to the power minus 0.7. Subtract one and multiply by one hundred. The exact fitted change is about minus 6.45 percent. Use the small-change rule to explain the slope and the exact calculation to report a policy-sized change.

\(\widehat{\log Y}=a+b\log X\)

The finite percentage difference between the exponentiated fits is \(100\{(X_1/X_0)^b-1\}\). With \(X_1/X_0=1.10\) and \(b=-0.7\), the exact change is about \(-6.45\%\).

### 11. Elasticity

> **Previous**  An elasticity describes how two proportional changes relate locally.  
> **Next**  How does a finite price increase differ from a tiny one?  

Rebuild the demand example without looking back. Start from a price ratio of 1.10 and explain why the local approximation differs.

In \(\log(quantity)=a-0.7\log(price)+u\), what is the local elasticity? What is the exact fitted quantity change for a 10% price rise?

An elasticity uses percentage changes on both sides. For the finite price increase asked here, use the new-to-old price ratio rather than treating a local approximation as exact.

**Practice:** In \(\log(quantity)=a-0.7\log(price)+u\), what is the local elasticity? What is the exact fitted quantity change for a 10% price rise?

### 12. Elasticity: explanation

> **Previous**  The proposed price increase gives a new price 1.10 times the old price.  
> **Next**  What does the income elasticity tell us about soda prices?  

For a finite price increase, raise the price ratio to the elasticity.

The elasticity is −0.7. A 10% price rise multiplies fitted exponentiated log quantity by \(1.1^{-0.7}\). The percentage contrast is \(100[1.1^{-0.7}-1]\), about −6.45%, not exactly −7%. Causal interpretation requires price exogeneity or a valid identification strategy.

The elasticity is −0.7. A 10% price rise multiplies fitted exponentiated log quantity by \(1.1^{-0.7}\). The percentage contrast is \(100[1.1^{-0.7}-1]\), about −6.45%, not exactly −7%. Causal interpretation requires price exogeneity or a valid identification strategy.

### 13. Read the actual price–income elasticity

> **Previous**  The fitted quantity falls by about 6.45% for this 10% price increase.  
> **Next**  Is another hour of practice worth the same at every starting point?  

The outcome lp is log soda price. The variable li is log local income. Find li and interpret a 1% income difference.

Look at the two variable names in the table. The letter L stands for the natural log. P stands for soda price, and I stands for local median family income. Find the income row. Its slope is about zero point zero three seven five. The next column gives the robust standard error, about zero point zero one four five.

Both variables are in logs. Imagine an area with one percent higher income. The model predicts a slightly higher price on the exponentiated scale. The increase is only about four hundredths of one percent. That is a small difference in price.

Area costs and market characteristics can also vary with income. The regression describes the price-income comparison in these records. A prediction of how a household transfer would change retailers' prices would require additional evidence about those mechanisms.

```text
. regress lp li, vce(robust)

------------------------------------------------------------------------------
             |               Robust
          lp | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
          li |   .0374749   .0145083     2.58   0.010     .0089527    .0659971
       _cons |  -.3613775   .1559216    -2.32   0.021     -.667908   -.0548471
------------------------------------------------------------------------------
```

### 14. A quadratic lets the slope change with X

> **Previous**  A 1% income difference predicts only about a 0.04% price difference.  
> **Next**  How many points does the curve predict for five more hours of practice?  

Practice may help less at longer hours. A quadratic includes hours \(X\) and their square \(X^2\). Its local slope measures the rate of change in the predicted score near a particular hour.

A quadratic includes both X and X squared. In our example, the fitted score is 500 plus eight times X minus 0.2 times X squared. If you move along the curve, the same one-unit change can have different effects on the fit at different starting values.

Take the derivative to find the local slope. The intercept contributes zero. The X term contributes eight. The squared term contributes minus 0.4 times X. That gives a slope of four at ten and zero at twenty. In the general formula, replace eight by b one and minus 0.2 by b two.

Follow the tangent, the straight line that gives the slope at the marked point. At five hours, the slope is six points per hour. At fifteen hours, it falls to two. At twenty, the tangent is flat. At twenty-five, the slope is negative.

We can fit the model with OLS because the unknown coefficients multiply known columns: a constant, X, and X squared. For a sizable change in X, calculate the fitted value at each endpoint. The derivative describes the slope at a point.

\(\widehat Y=500+8X-0.2X^2\)

Local slope: \(d\widehat Y/dX=8-0.4X\) At 10 hours the local slope is 4 points per hour.

General slope: \(b_1+2b_2X\)

### 15. Use a finite quadratic difference for a finite change

> **Previous**  The tangent shows how quickly the fitted score rises at a given hour.  
> **Next**  How does one extra hour change predicted output in a production model?  

Starting at \(X\) hours, add \(\Delta\) hours. The squared term changes by \((X+\Delta)^2-X^2=2X\Delta+\Delta^2\). A tangent keeps only the starting slope.

Increase X from ten to fifteen in the teaching curve. The first fitted score is 560 and the second is 575, so the finite fitted difference is fifteen points. At the starting value ten, the local slope was four. Multiplying that slope by five would give twenty and overstate the finite difference because the slope falls along the curve.

Let delta denote a finite change from a starting value X. Expand the square of X plus delta and subtract the original fitted value. The remaining terms are b one times delta plus b two times the quantity twice X times delta plus delta squared. This expression equals direct prediction and subtraction. The derivative becomes a useful approximation when the proposed change is small enough that the slope barely changes.

\(\begin{aligned}\widehat Y(10)&=560\\[2pt]\widehat Y(15)&=575\\[2pt]\Delta\widehat Y&=575-560=15\end{aligned}\)

\(\Delta\widehat Y=b_1\Delta+b_2(2X\Delta+\Delta^2)\)

Local approximation: \(4\times5=20\), not the finite difference.

### 16. What changes when hours rise from four to five?

> **Previous**  From 10 to 15 hours the score rises by 15 points as the slope falls.  
> **Next**  Which slope captures the gain over that entire hour?  

Take the fitted production rule \(\widehat Y=10+12H-H^2\), where \(H\) denotes hours.

Suppose we include both hours and hours squared in a model of output.

At four hours, another hour raises the squared term from sixteen to twenty five.

Use that change of nine to calculate the full effect of the extra hour.

Both hours and hours squared change together.

The squared term rises by \(5^2-4^2=9\).

The fitted change is \(12(1)-9=3\) units of output.

### 17. Why does the derivative give a different answer?

> **Previous**  Going from four to five hours adds three units of predicted output.  
> **Next**  Where does the practice score peak, and is that point in the data?  

For the production rule \(\widehat Y=10+12H-H^2\), the slope at four hours is \(12-2(4)=4\).

Compute the slope at five hours and at the midpoint of the interval.

Which slope gives the exact change over one hour in this quadratic?

Hours | 4 | 4.5 | 5
--- | --- | --- | ---
Slope | 4 | ? | ?

**Solution**

Hours | 4 | 4.5 | 5
--- | --- | --- | ---
Slope | 4 | 3 | 2

The endpoint slope is 2. The midpoint slope is 3. A straight-line slope function averages to its midpoint value. This shortcut depends on the quadratic form.

### 18. A turning point must be inside a meaningful range

> **Previous**  A quadratic’s midpoint slope gives its average slope over the interval.  
> **Next**  Does the retail sample give us convincing evidence of curvature?  

Return to the practice score \(\widehat Y=500+8X-0.2X^2\). Does the sample include the hours at which the fitted score peaks?

A turning point is where the fitted local slope reaches zero. Solve b one plus twice b two times X equals zero. If b two is nonzero, X star is minus b one divided by twice b two. The squared coefficient tells us the shape. Negative gives a maximum. Positive gives a minimum.

In our example, X star is twenty. If the data only went up to fifteen, the fitted maximum would be outside the observed range. That is an extrapolation, a prediction beyond the observed inputs. If the squared coefficient is close to zero, a small change in its estimate can also move X star a long way. Check the data range, uncertainty and whether the fitted curve supports the decision before recommending a policy target.

\(X^*=-\dfrac{b_1}{2b_2}\) when \(b_2\ne0\) Here the slope reaches zero at 20 hours. Check whether that lies in the data.

**Practice:** Suppose the data cover 0 to 15 hours. Have we seen evidence of a peak within that range?

**Explanation:** No. The fitted slope is still positive at 15. The predicted maximum at 20 extrapolates beyond these observations.

### 19. Inspect the actual curvature rather than assume it

> **Previous**  A fitted peak at 20 hours is hard to defend if observations stop at 15.  
> **Next**  How can we ask Stata for the price slope at three income levels?  

In Stata, c. marks a continuous input. Using ## with the same input includes its square. In the squared row, e−06 means millionths. Compare the estimate with its standard error.

Read the command before the coefficients. In Stata, the c prefix marks income as continuous. The double-hash operator includes its main term and product. Using income on both sides of that product creates income squared.

Find the squared income row. The letter E followed by minus six tells you to move the decimal point six places to the left. The coefficient is about minus eight millionths. The robust standard error is about eight hundred and thirty three millionths. The estimate is small compared with its uncertainty. This gives us little evidence of curvature.

Compare predicted prices over the income range you actually observe. A turning point calculated from such a small and uncertain squared coefficient would be unstable. Choose the specification for the question and check how much its predictions change.

```text
. regress sprice c.inc10##c.inc10, vce(robust)

---------------------------------------------------------------------------------
                |               Robust
         sprice | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
----------------+----------------------------------------------------------------
          inc10 |   .0091573   .0103187     0.89   0.375    -.0111286    .0294432
                |
c.inc10#c.inc10 |  -7.86e-06   .0008332    -0.01   0.992    -.0016458    .0016301
                |
          _cons |   1.002011   .0304353    32.92   0.000     .9421772    1.061845
---------------------------------------------------------------------------------
```

### 20. Ask Stata for slopes at stated values

> **Previous**  The squared income coefficient is small relative to its standard error.  
> **Next**  How can a model of log prices predict the arithmetic mean price?  

The margins command reports local slopes. The option dydx selects income. The at option chooses starting incomes of 20,000, 40,000 and 60,000 dollars.

After fitting the quadratic, the margins command asks for the local slope at stated income values. The dydx option selects the input to differentiate. The at option chooses two, four and six units of scaled income, or twenty, forty and sixty thousand dollars.

Read the three derivative rows as fitted dollar changes per additional ten thousand dollars near each starting income. Each slope combines the linear coefficient with twice the squared coefficient times that income. Its variance depends on the uncertainty in both coefficients and their covariance.

The output calls this a delta-method calculation. It passes coefficient uncertainty through the formula for the slope using how the formula changes locally. In this linear combination of fitted coefficients, that covariance calculation is exact once their covariance estimate is specified. We use the same idea for nonlinear transformations later.

```text
. margins, dydx(inc10) at(inc10=(2 4 6))

Conditional marginal effects                               Number of obs = 401
Model VCE: Robust

Expression: Linear prediction, predict()
dy/dx wrt:  inc10
1._at: inc10 = 2
2._at: inc10 = 4
3._at: inc10 = 6

------------------------------------------------------------------------------
             |            Delta-method
             |      dy/dx   std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
inc10        |
         _at |
          1  |   .0091259   .0071961     1.27   0.205    -.0050213    .0232731
          2  |   .0090945    .004394     2.07   0.039      .000456    .0177329
          3  |    .009063   .0030074     3.01   0.003     .0031507    .0149754
------------------------------------------------------------------------------
```

### 21. Retransforming a log fit needs care

> **Previous**  Each local slope combines the linear and squared income coefficients.  
> **Next**  Could two groups have the same mean log price but different mean prices?  

For prices 1 and 9, the correction factor is \(5/3\). Multiply the geometric mean by it to recover \(3(5/3)=5\).

Let m of X be the population mean of log Y at the stated X, and u the remaining log error. Start from log Y equal to m of X plus u. On the original scale, Y is the exponential of m times the exponential of u.

At a fixed X, the first factor is a constant. Multiply that constant by the average of the second factor at the same X. Their product gives the mean of Y at that X. This factor can differ from one even when u has mean zero. Recall the two prices, one and nine. Exponentiating their mean log gives three, while their mean price is five.

If the goal is to predict the arithmetic mean price, estimate that extra factor. For a ratio of arithmetic means, check whether the two factors cancel or estimate how they differ. First say which average you want to report.

For positive price \(Y\), let \(m(X)\) be the mean log price at income \(X\). Write \(\log Y=m(X)+u\), where \(u\) is the remaining gap.

\(E(Y\mid X)=\exp\{m(X)\}\,E\{\exp(u)\mid X\}\)

The retransformation factor need not be one or constant across X.

### 22. Can two groups have equal mean logs and different mean prices?

> **Previous**  The conversion depends on the distribution of log errors at each income.  
> **Next**  Which observations could we lose by taking logs?  

Group A always pays 10. Half of group B pays 5 and half pays 20.

The mean log price in B equals \(\log(\sqrt{5\times20})=\log(10)\).

Calculate each group’s arithmetic mean price.

**Solution**

The arithmetic means are 10 and 12.5. Exponentiating a fitted log mean loses the difference in dispersion that matters for expected spending.

### 23. Zeros and negative values are substantive information

> **Previous**  A fixed price of $10 and an even mix of $5 and $20 have the same mean log.  
> **Next**  Does logging both variables remove the influence of a common cause?  

Do not hide them through an automatic log transformation.

The natural log is defined only for positive values. Dropping nonpositive records changes the sample. Adding an arbitrary constant changes the interpretation of the fitted relation. Neither step should be treated as a harmless software repair.

In this retail application, the analysis explicitly requires positive observed price and income. In an application with genuine zero spending or zero employment, a different outcome model may be more useful. Explain the economic meaning of the zeros and the target population before selecting a transformation. Always report the sample restriction that the command actually used.

The natural log is defined only for positive values.

In this retail application, the analysis explicitly requires positive observed price and income.

**Practice:** A free soda has price zero. Does a regression of log prices describe all offers if we drop free sodas?

**Explanation:** It describes the positive-price sample. Free offers may matter for an affordability question.

### 24. Transforming the variables does not close a backdoor

> **Previous**  Logging only positive values can exclude economically meaningful zeros.  
> **Next**  How would you compare both models for a rise from $30,000 to $50,000?  

Neighborhood conditions can influence both income and prices. Trace that backdoor path, a route starting with an arrow into income. Does logging either variable block it?

Suppose neighborhood characteristics C influence both local income X and retail prices Y. That common-cause route is present whether we fit prices in dollars or log prices. Logging an observed variable changes its numerical scale. It does not remove the neighborhood mechanism or turn an observational income comparison into a policy experiment.

The diagram describes the economic variables before transformation. Choose a functional form that gives a useful local or finite contrast, and separately explain what adjustment or design addresses the alternative route. A curved line can fit the observed prices well while still mixing the income relationship with omitted local characteristics.

This also works in the other direction: a defensible causal design still needs a meaningful numerical specification. We need both pieces. State the comparison the graph supports and the quantity the equation reports, rather than asking R-squared or a logarithm to do the work of identification.

Functional form chooses the scale and shape.

Identification addresses the alternative causal explanations.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=07&mode=class&page=24&v=9f05888e8466). Trace the paths and explain why each one is open or blocked.

### 25. Translate retail coefficients into a useful contrast

> **Previous**  Neighborhood conditions can still affect both income and prices.  
> **Next**  How close are the two fitted percentage changes for that income rise?  

Use lab_05.do and retail.csv. First compare a $20,000 increase in income in the level model with a separate 10% increase in the log model.

First interpret two separate comparisons. In levels, raise income by twenty thousand dollars. In the log model, raise it by ten percent. Now give both fits the same question. When income rises from thirty to fifty thousand dollars, how much does each fitted price rise relative to its own starting value? Calculate both percentages before comparing.

**Practice:** Move from 30,000 to 50,000 dollars in both fits. Compare percentage changes relative to each model’s own starting fit. Save your commands and log.

### 26. Translate retail coefficients into a useful contrast: explanation

> **Previous**  Each model needs a starting price for the same $30,000 income.  
> **Next**  Which income values make a fair comparison of fitted prices?  

Use unrounded coefficients. For the second comparison, income rises from 30,000 to 50,000 dollars.

In levels the increase is about one point eight one cents. Divide by the fitted price at thirty thousand dollars and multiply by one hundred. That gives about one point seven six percent.

In logs the original ten percent increase in income gave about zero point three six percent. For our common comparison, raise five thirds to the income slope, subtract one and convert to percent. The exponentiated fit rises by about one point nine three percent. To interpret that as a change in arithmetic mean price, check how the retransformation factor varies with income.

Levels, in dollars  \(2\widehat b=0.018147\)

Relative to the starting fit  \(100(2\widehat b)/(\widehat a+3\widehat b)=1.7628\%\)

Log model, 10% income rise  \(100(1.1^{0.037475}-1)\approx0.3578\%\)

Common endpoints  \(100[(5/3)^{0.037475}-1]\approx1.9328\%\)

[Compare price changes](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=07&mode=class&page=26&v=9f05888e8466). Hold the starting income fixed. Compare both models at the same endpoint.

### 27. Compare predictions for the same realistic change

> **Previous**  The level fit rises about 1.76% and the exponentiated log fit about 1.93%.  
> **Next**  How should an analyst choose which price change to report?  

Choose a second pair of incomes within the observed range. Compare the fitted percentage changes over those same endpoints.

Choose two income values within the observed range and calculate the fitted price at each under the level and log specifications. Then subtract or divide according to the question. The same numerical coefficient can imply very different changes when units and transformations differ.

Comparing predictions also makes model differences understandable to a nontechnical reader. Show the income range supported by the records, the fitted curves and the proposed contrast. Avoid evaluating one model at an observed income and another at an unsupported extrapolation. A fair comparison keeps both the sample and the economic scenario clear.

### 28. Choose a form for a decision-sized comparison

> **Previous**  A fair comparison uses the same endpoints within the observed income range.  
> **Next**  Could the staffing slope differ across groups of school districts?  

Keep fit, interpretation and design connected.

An analyst studying affordability may want dollar price differences. A demand study may naturally focus on elasticities. A study of diminishing gains may need a changing slope. These choices follow the economic question rather than a competition to maximize R-squared across incompatible outcome scales.

Use graphs and stated prediction contrasts to communicate the model. Identify which comparisons are within the observed data and which rely on extrapolation. Then carry forward the same identification and uncertainty questions used in the linear model. Transforming variables can improve the representation of a relationship, but it does not itself make the regressor exogenous.

An analyst studying affordability may want dollar price differences.

Use graphs and stated prediction contrasts to communicate the model.

**Practice:** One shop budgets a fixed amount per soda. Another compares price growth across areas. Which unit helps each reader?

**Explanation:** Use dollars for a fixed budget and percent for relative growth. Give both starting prices.

### 29. Does the staffing association differ across district groups?

> **Previous**  The units and the size of the proposed change guide the choice of model.  
> **Next**  How do we code the districts on either side of the 10% threshold?  

We allowed a slope to vary with income. Now let the staffing slope vary across two groups defined by the share of English learners.

A single staffing slope may hide different fitted patterns across districts. We will compare districts with English-learner shares below ten percent with those at or above ten percent. This threshold defines a descriptive grouping for the exercise, not a randomly assigned policy.

An interaction is a product of regressors that allows the relationship of one variable with the outcome to depend on another. We will derive each group's line before reading Stata. This prevents a common mistake: treating the interaction coefficient as the whole effect for the second group rather than the difference between group slopes.

### 30. Define the indicator and reference group

> **Previous**  An interaction lets the staffing slope vary with the English learner share.  
> **Next**  Why do we leave out one group indicator when we use an intercept?  

Read \(1\{\cdot\}\) as 1 when the statement inside is true and 0 otherwise. EL is the English-learner percentage.

Let D equal one for the higher-English-learner-share group and zero for the lower-share group. An indicator, or dummy variable, is coded this way to represent a condition. The D equals zero group is the reference group: its line is described by the intercept and the main staffing coefficient before interaction additions.

Changing the reference group changes how coefficients are labeled, but not the fitted group predictions when the same model is represented correctly. Always state the coding and threshold in words. Without that information, a group coefficient or interaction cannot be interpreted reliably.

\(D_i=1\{\mathrm{EL}_i\ge10\}\)

**Practice:** A district has 10% English learners. What code does it receive? Which group is the reference?

**Explanation:** It receives 1. The reference group has shares strictly below 10% and receives 0.

### 31. Multiple categories require a base category when there is an intercept

> **Previous**  Districts below 10% form the reference group and receive a zero.  
> **Next**  How can we compare store sizes after changing the reference group?  

Suppose each district belongs to exactly one of \(G\) groups. Its row contains one 1 and zeros elsewhere. Why does adding every indicator duplicate the intercept column?

Suppose a variable records G groups and each observation belongs to exactly one. Define one zero-or-one indicator for every group. Because each observation is in one group, its indicators sum to one. All G indicators therefore reproduce the column of ones used for the intercept. Including all of them gives exact collinearity, the dummy-variable trap.

Use an intercept and G minus one indicators. The omitted group is the base category. The first form reports differences from that base. Alternatively, all G indicators without a separate intercept can directly represent the group intercepts. With the other terms represented consistently, these are two ways of describing the same fitted group means.

Stata's i prefix tells it that a variable defines categories, so it can handle the base group and label the comparisons. Always state the category coding and which other inputs are held fixed.

\(D_1+\cdots+D_G=1\): all \(G\) indicators and an intercept are linearly dependent.

With an intercept, include \(G-1\) indicators. Compare each group with the omitted group.

Stata factor notation i.group records the category structure.

### 32. Why does an omitted category still have a fitted value?

> **Previous**  The full set of group indicators adds up to the intercept column.  
> **Next**  How do we let the two district groups have different staffing slopes?  

A store can be small, medium or large. Let the fitted price be \(20+3M+7L\) with indicators for medium and large.

Substitute both indicators for a small store.

Compare a large store with a medium one. Then change the base to medium.

**Solution**

Predictions are 20, 23 and 27. The large-minus-medium gap is 4. With medium as base the intercept is 23, and small and large carry coefficients of \(-3\) and 4.

### 33. Write the interacted equation

> **Previous**  Changing the base store changes the coefficients but preserves fitted prices.  
> **Next**  What does each group’s line look like at a fixed income?  

Suppose two district groups have different staffing slopes. Let \(D\) equal 1 for the higher English learner group and 0 otherwise. Can we make an extra slope apply only when \(D=1\)?

In Week Three we held other inputs fixed and read one staffing slope. What if staffing matters more in one group than in the other?

Use the group indicator as a switch. Multiply the staffing ratio by that indicator. At twenty students per teacher, the product is zero in the first group and twenty in the second. That product is called an interaction.

Now put both the group indicator and the product into the score equation. Keep the same income slope in both groups.

The indicator by itself shifts the starting height. The product changes the tilt. Beta three measures the difference between the two staffing slopes. To recover the second slope we must add that difference to the first slope. Try switching the indicator off and on before looking at the two fitted lines.

Multiply staffing \(X\) by the group indicator. The interaction \(XD\) equals zero in group 0 and equals \(X\) in group 1.

For score \(Y\) and income \(W\), write \(Y_i=\beta_0+\beta_1 X_i+\beta_2 D_i+\beta_3 X_i D_i+\gamma W_i+u_i\).

At fixed income the intercept shifts by \(\beta_2\). The staffing slope shifts by \(\beta_3\), from \(\beta_1\) to \(\beta_1+\beta_3\). The income slope \(\gamma\) is common.

**Practice:** If the reference slope is 1 and the interaction coefficient is −3, which slope applies in group 1?

**Explanation:** The slope is \(1+(-3)=-2\). The coefficient of −3 describes how much the slope changes between groups.

### 34. Substitute zero and one before interpreting

> **Previous**  Multiplying staffing by the group indicator lets the second slope differ.  
> **Next**  Which way do the two fitted district lines actually slope?  

Assume \(E(u\mid X,D,W)=0\) and fix income \(W\). The animation uses illustrative slopes. The school estimates come separately.

Hold the other controls fixed and plug zero into the group indicator D. Both terms that contain D vanish. The first group's fitted line has staffing slope beta one.

Now plug in one. The group term adds beta two to the intercept. The product of staffing and the group indicator adds beta three to the staffing slope. The second group's slope is beta one plus beta three. The interaction coefficient beta three gives the difference between the slopes.

The intercept gap measures the difference between groups at zero students per teacher. Use a realistic ratio to compare fitted scores in the data range. To compare the effects of a staffing change, calculate the change along each group's fitted line.

For example, the first line falls two points per extra student. Shift the whole line up ten points. The two slopes still match. Now tilt the second line so it falls just one point per student. The difference in slopes is plus one.

\(D=0:\quad \partial E(Y\mid X,D,W)/\partial X=\beta_1\)

\(D=1:\quad \partial E(Y\mid X,D,W)/\partial X=\beta_1+\beta_3\)

### 35. Read both fitted lines in the actual school data

> **Previous**  The interaction measures the difference between the two staffing slopes.  
> **Next**  Which Stata rows give the reference slope and the change in slope?  

Now use the district estimates. The graph holds income at the sample mean as we compare the two staffing slopes.

The lower-share group's staffing slope is 0.680. The interaction is -2.192, so the higher-share group's fitted slope is about -1.512. These are conditional associations with income held fixed. They do not establish that changing a district's group status would cause either pattern.

Both lines hold income at the sample mean. Compare their slopes. The interaction changes the slope, while the group indicator shifts the intercept. Together they tell us how the fitted score gap varies with staffing.

**Practice:** Starting from a slope of 0.680, does a slope difference of −2.192 reverse the sign?

**Explanation:** Yes. The higher-share slope is about −1.512 points per additional student per teacher at the same income.

### 36. Factor-variable syntax keeps the model explicit

> **Previous**  At a common income the lower-share line slopes up and the other slopes down.  
> **Next**  What does a reduction of two students per teacher predict in one group?  

In c.str##i.high, c.str marks a numeric staffing ratio and i.high marks the two groups. The double hash includes both inputs and their product.

In Stata, c.str treats staffing as a numerical input whose size matters, rather than as separate categories. i.high marks the group indicator as categorical. The double-hash operator includes both main effects and their interaction. This makes the intended model easier to inspect and supports post-estimation comparisons.

Read the resulting row labels rather than assume every coefficient applies to every group. The staffing row gives the reference slope. The interaction row gives the additional slope for the higher-share group. The group indicator row gives an intercept difference. These meanings follow the coding we defined before estimating.

```text
. regress score c.str##i.high income, vce(robust)

------------------------------------------------------------------------------
             |               Robust
       score | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
         str |   .6800597   .3532615     1.93   0.055    -.0143453    1.374465
      1.high |   28.41596   12.83889     2.21   0.027     3.178593    53.65332
             |
  high#c.str |
          1  |  -2.192258   .6399264    -3.43   0.001    -3.450159   -.9343566
             |
      income |   1.651672   .1034089    15.97   0.000     1.448401    1.854942
       _cons |   622.5112   7.209389    86.35   0.000     608.3397    636.6826
------------------------------------------------------------------------------
```

### 37. Calculate a policy contrast within a group

> **Previous**  Stata reports the staffing slope and the interaction in separate rows.  
> **Next**  How do we measure uncertainty when a slope adds two coefficients?  

A two-student change uses that group’s total slope.

For the higher-share group, a two-student reduction changes the fitted score by minus two times the sum of beta one and beta three. The grouping and income value are held fixed in this calculation. The result differs from simply multiplying the interaction coefficient by minus two.

The distinction matters in policy applications where one group responds differently from another. A slope difference describes heterogeneity, meaning variation in the fitted relationship across groups. The total group slope describes the within-group change. Name which of those quantities the question asks for before calculating or testing it.

\(\Delta\widehat Y_{D=1}=-2(\widehat\beta_1+\widehat\beta_3)\)

```text
. lincom -2*str-2*1.high#c.str

------------------------------------------------------------------------------
       score | Coefficient  Std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
         (1) |   3.024396   1.071979     2.82   0.005       .91721    5.131582
------------------------------------------------------------------------------
```

### 38. The SE of a sum needs covariance

> **Previous**  For the higher-share group the fitted score rises by about 3 points.  
> **Next**  How do we test the higher-share staffing slope as a single quantity?  

Use the Week 5 contrast with both weights equal to 1. Here \(V_{11}\) and \(V_{33}\) are the two coefficient variances, and \(V_{13}\) is their covariance. Does its sign matter?

The higher-group slope adds the staffing and interaction coefficients. Across repeated samples the two estimates can move together. Their covariance measures this co-movement as the average product of their deviations from their respective means.

Suppose their variances are 0.04 and 0.09 and their covariance is minus 0.03. The variance of the sum is 0.04 plus 0.09 plus twice minus 0.03, which is 0.07. Its standard error is the square root, about 0.265. The displayed V eleven and V thirty-three are the two variances, and V thirteen is their covariance. Stata's lincom uses all three pieces to report the group slope and its uncertainty.

\(\operatorname{Var}(\widehat\beta_1+\widehat\beta_3)=V_{11}+V_{33}+2V_{13}\)

Example: \(SE=\sqrt{0.04+0.09+2(-0.03)}=\sqrt{0.07}\approx0.265\)

### 39. Read the higher-group slope as one tested quantity

> **Previous**  The variance of a sum includes twice the covariance of the estimates.  
> **Next**  How does the gap in fitted scores vary with the staffing ratio?  

Back in the district data, use lincom to estimate the higher-share slope and its uncertainty together.

The lincom command adds the staffing main effect and the group interaction. Its coefficient is the higher-share group's total staffing slope. Its SE and interval use the covariance between those two estimates.

Compare this with the interaction row alone. A significant interaction tests a difference between slopes. A test of the combined slope asks whether the higher group's slope differs from a stated value. One can be detected when the other is not. This is why comparing two separate significance stars is not a valid test that two group effects differ.

```text
. lincom str+1.high#c.str

------------------------------------------------------------------------------
       score | Coefficient  Std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
         (1) |  -1.512198   .5359897    -2.82   0.005    -2.565791    -.458605
------------------------------------------------------------------------------
```

### 40. A group gap can depend on X

> **Previous**  Stata combines both estimates and their uncertainty to test that slope.  
> **Next**  What if both inputs in an interaction can vary continuously?  

At the same income, subtract the lower-share prediction from the higher-share prediction. At a ratio of 20 the gap is \(\beta_2+20\beta_3\). Can we make that the new group coefficient?

The group indicator shifts the fitted intercept by beta two, and its interaction shifts the staffing slope by beta three. Subtract the fitted value for group zero from that for group one at the same staffing X and income. The gap is beta two plus beta three times X. It is not a single constant when the slopes differ.

The intercept gap refers to X equal to zero, which is not a realistic school-staffing ratio. To make it refer to 20 students per teacher, define a centered regressor as X minus 20 and rewrite the same model using it. Centering means subtracting a chosen reference value. It changes coefficient labels and the meaning of an intercept but leaves the fitted lines unchanged. We verify this algebra below.

\(\mathrm{Gap}(X)=\beta_2+\beta_3X\)

Center at 20: \(X^c=X-20\)

### 41. An interaction between two continuous inputs changes both partial slopes

> **Previous**  With different slopes, we need a staffing ratio to report the group gap.  
> **Next**  What changes if we measure staffing relative to 20 students per teacher?  

In this example \(X\) is staffing and \(W\) now denotes English learner percentage. Replacing the two groups with the exact percentage lets the staffing slope change continuously.

The same interaction logic applies when both inputs are continuous. Let X and W be two measured predictors, and include their product with both main terms. The fitted local slope on X is b one plus b three times W. The fitted local slope on W is b two plus b three times X. Thus the interaction coefficient describes how one local slope changes when the other input rises by one unit.

Its units combine the units of both inputs. In the school application, this logic could describe a staffing slope that varies with language share. Evaluate a meaningful pair of inputs rather than interpreting a main coefficient only at an unrealistic zero. For a finite change, compare fitted values at the proposed inputs. A local derivative alone need not describe the full contrast.

\(\widehat Y=b_0+b_1X+b_2W+b_3XW\).

\(\partial\widehat Y/\partial X=b_1+b_3W\), \(\partial\widehat Y/\partial W=b_2+b_3X\).

Evaluate slopes or finite contrasts at explicitly stated input values.

### 42. Centering changes coefficient labels, not fitted values

> **Previous**  Each input’s slope depends on the value of the other input.  
> **Next**  Would the two example lines cross where we actually observe both groups?  

Return to the two district groups. Measure staffing relative to 20 students per teacher so the group coefficient describes a realistic gap.

Define a centered ratio as X minus twenty. In the interacted equation, the group main effect now describes the fitted group gap at a ratio of twenty rather than zero. The interaction still describes the slope difference. Predictions at any actual staffing ratio remain unchanged when the model is re-expressed consistently.

This is a useful presentation choice, especially when an uncentered intercept lies far outside the data. It does not remove confounding or create new information. Its benefit is that a coefficient now answers a more meaningful reference comparison, which should be stated in the report.

\(X_i^c=X_i-20\)

**Practice:** What value does a district at 22 receive after centering? Has its predicted score changed?

**Explanation:** It receives 2. Rewriting a model with both main terms and their product changes the reference point and leaves the predictions unchanged.

### 43. Where would the two fitted lines cross?

> **Previous**  The group coefficient now gives the fitted gap at 20 students per teacher.  
> **Next**  When could different fitted responses reflect different policy effects?  

Suppose the reference group has line \(700-2X\) and the second group has \(680-X\).

Write the second minus the first as a function of \(X\).

Find the zero gap and check whether it lies in a common observed range of 16 to 19.

**Solution**

The gap is \(-20+X\). The fitted lines cross at 20, beyond the range in which we observe both groups. The data support comparisons over 16 to 19.

### 44. Separate group heterogeneity from causal identification

> **Previous**  A crossing outside the common range relies on extrapolation.  
> **Next**  How would you compare a two-student reduction across district groups?  

Group heterogeneity means fitted differences can vary across groups. What would make these differences causal? Compare a prior district characteristic with a skill learned after training.

The school grouping is based on observed language composition. Its members can differ in many measured and unmeasured ways. An interaction describes how a conditional fitted relationship differs across these groups, but does not make the group comparison experimental.

For a causal heterogeneity claim, explain how staffing variation is identified within each relevant group and whether the assumptions support comparing those effects. Also consider whether the group characteristic is measured before treatment. Interacting an endogenous variable with a group indicator generally does not remove the underlying endogeneity.

Suppose we want to evaluate a separate policy that offers teacher hiring to some districts. First use the design conditions from Week One to justify a causal comparison at the same prior characteristics. Fit one outcome equation for districts with the policy and another for districts without it. Then make both predictions for each target district, using that district's own prior characteristics in both equations. Average the prediction differences across the target districts. This is one way to estimate an average effect using regression adjustment.

Now look at the training diagram. Training can build skills, and skills can raise earnings. On this path, skills are a mediator. Look at the arrow from prior ability into skills. Both training and ability point into skills, so skills are also a collider on a second path. Trace that path from training to skills. Now follow the arrow backward to ability and then forward to earnings. Conditioning on skills can both block part of the training effect and open this second path. An interaction term alone cannot tell us which variables to control for.

Teacher-hiring example. With a credible design, fit outcome means with and without the policy.

Use each target district’s prior characteristics for both predictions. Average the differences.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=07&mode=class&page=44&v=9f05888e8466). Try an available control and trace which routes open or close.

### 45. Turn an interaction into two policy contrasts

> **Previous**  A causal comparison needs credible assignment and carefully chosen controls.  
> **Next**  What does the refitted district model tell us at a ratio of 20?  

Run lab_07.do. At fixed income, calculate each group’s staffing slope and predicted change for two fewer students per teacher. Use lincom for the higher-share interval.

Run lab_07.do. Compute the staffing slope for each language-share group and the fitted score contrast for a reduction of two students per teacher in each group, holding income fixed. Use the lincom output to assess the higher-share contrast. Explain why the group slope difference and the group intercept difference answer different questions.

Center staffing at 20 and refit the same interaction model. Interpret the resulting group-indicator coefficient and verify that fitted group slopes have not changed. Write and run your own commands, then save the code, execution log and an explanation in your own words. The independent practice file is a worked reference.

**Practice:** Center staffing at 20 and refit the same interaction model. Interpret the resulting group-indicator coefficient and verify that fitted group slopes have not changed. Keep your commands, log, output and interpretation.

### 46. Turn an interaction into two policy contrasts: explanation

> **Previous**  Both comparisons hold income fixed and use the same change in staffing.  
> **Next**  How do we record mortgage denials and the share of income paid?  

Two fewer students per teacher predict about 1.36 points less for the lower-share group. For the higher-share group add the interaction to the reference slope first. CI means confidence interval.

Start with the lower share group. Its slope is about zero point six eight. Add the interaction coefficient, about minus two point one nine. This gives a slope of about minus one point five one for the higher share group. A reduction of two students per teacher moves us left on both lines. Multiply each slope by minus two. The fitted score falls by about one point three six points in the first group and rises by about three point zero two points in the second.

Use lincom for the second contrast because its uncertainty depends on covariance between the staffing and interaction estimates. The interaction measures a difference in slopes, while the group indicator shifts the intercept. Neither is automatically a causal subgroup treatment effect. The adjusted comparison and the reason for different staffing choices within each group still need to be defended.

The group gap at a staffing ratio of 20, holding income fixed, is -15.429199 score points with robust SE 1.128935. Centering changes the reference point for the intercept comparison. It does not change predictions or the two group slopes.

Higher-share two-student contrast: \(+3.0244\) points, 95% CI \([0.9172,5.1316]\).

Group gap at ratio 20: \(-15.429199\), robust SE \(1.128935\).

Centering changes the reference point, not the predictions.

### 47. How does payment burden predict mortgage denial?

> **Previous**  At a ratio of 20, the higher-share group’s fitted score is 15 points lower.  
> **Next**  Why can an average of zeros and ones represent a probability?  

We just used a zero-or-one variable to select an input slope. Now let it record the outcome. Among similar applicants, what does the average of those zeros and ones measure?

A lender records whether each mortgage application is denied. Code denial as one and non-denial as zero. In the historical sample, payment-to-income ratio measures the proposed payment burden as a fraction. An applicant at 0.40 would devote forty percent of the measured income to the stated payment measure.

Our first question is predictive: how does denial probability vary across observed applicants with different burdens? A separate causal question would ask what happens under a specified intervention changing burden for the same kind of applicant. Other borrower characteristics and selection into applying can separate those questions. For now, fit a straight line and check where it gives sensible probabilities. In week fifteen, we will use the same applications to compare two curves that stay between zero and one.

Outcome: denied = 1, not denied = 0.

Payment-to-income ratio: a fraction, with 0.40 representing 40%.

Define prediction before making an intervention claim.

### 48. The conditional mean of an indicator is a probability

> **Previous**  Denial takes the value one and the payment share is a fraction.  
> **Next**  How do percentage points differ from a relative percent change?  

If 20 of 100 loans are denied, the indicator average is 0.20. In a population with denial probability \(p\), its mean is \(1p+0(1-p)=p\). A linear probability model (LPM) approximates this probability with a line.

An indicator takes value one when an event occurs and zero otherwise. Here Y equals one for a denied mortgage application. If 20 of 100 comparable applications are denied, their average Y is 0.20, which is the observed denial frequency. In the population, the average zero-or-one outcome at a fixed X equals the event probability at that X.

The linear probability model fits a straight line to the probability of denial. Call the intercept a and the slope b. Suppose the payment share rises from thirty percent to forty percent. The regressor is a fraction, so the change is one tenth. Multiply b by one tenth to get the fitted probability change. Multiply that change by one hundred to report it in percentage points.

\(Y\in\{0,1\}:\quad E(Y\mid X)=\Pr(Y=1\mid X)=p(X)\)

LPM: \(p(X)\approx a+bX\)

### 49. A probability change is not a relative percent change

> **Previous**  At each payment share, the mean denial indicator gives the denial risk.  
> **Next**  How would you report the change in risk between two applicants?  

Keep percentage points and percent distinct.

Suppose the probability of denial rises from eighteen percent to twenty three percent. Subtract eighteen from twenty three. The increase is five percentage points. For a relative change, divide five by the starting value of eighteen. That gives an increase of about twenty eight percent. We used the same two probabilities for both calculations.

For a regression coefficient, first identify the regressor change and calculate the probability difference. Only then express it in percentage points or relative percent if useful. Saying a probability rises by five percent when the intended meaning is five percentage points can materially change a policy interpretation.

\(0.23-0.18=0.05=5\) percentage points

Relative percent: \(100(0.05/0.18)\approx27.8\%\)

### 50. Probability scale

> **Previous**  A relative increase uses the starting probability as its denominator.  
> **Next**  How can the same pair of probabilities give two different numbers?  

Recover both measures without the animation. A covariate vector lists the inputs for one applicant, such as income and payment burden.

An LPM predicts 0.18 at one covariate vector and 0.23 at another. State the change in percentage points and relative percent.

Subtract the two probabilities, then multiply by 100 for percentage points. For a relative percent, divide by the starting probability as well.

**Practice:** An LPM predicts 0.18 at one covariate vector and 0.23 at another. State the change in percentage points and relative percent.

### 51. Probability scale: explanation

> **Previous**  The exercise compares two predicted probabilities for different applicants.  
> **Next**  What does the mortgage model predict as the payment share rises?  

The relative increase depends on the starting probability.

The change is 0.05, or 5 percentage points. Relative to 0.18 it is \(100\times0.05/0.18=27.78\%\). These are different scales. The contrast is predictive unless identification assumptions support a causal claim.

The change is 0.05, or 5 percentage points. Relative to 0.18 it is \(100\times0.05/0.18=27.78\%\). These are different scales. The contrast is predictive unless identification assumptions support a causal claim.

### 52. Read the actual LPM coefficient

> **Previous**  A rise from 18% to 23% is 5 percentage points or about 28% in relative terms.  
> **Next**  Why does the spread of a binary outcome depend on its probability?  

Use the estimated line to compare payment shares of 0.30 and 0.40. Keep the change in the input separate from the change in predicted risk.

In the Stata output, denial is coded as one and approval as zero. Look at the row labeled P I R. Those letters stand for the payment to income ratio. Its fitted slope is about zero point six zero four. Its robust standard error is about zero point zero nine eight.

An increase of one full unit would mean a rise of one hundred percentage points in the payment burden. Try a smaller increase. Move from thirty to forty percent. The ratio rises by one tenth. Multiply the fitted slope by one tenth to get about zero point zero six zero four. That is an increase of about six percentage points in the fitted probability of denial.

The straight-line approximation describes denial rates across the observed applicants. Later we compare bounded probability functions on these same inputs. Keep the input scale explicit when reading their coefficients.

[Practice Q07.9](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=7&q=07.9)

**Practice:** Use the intercept and slope to find both predicted denial probabilities. Report the increase in percentage points and as a percentage of the starting probability.

**Explanation:** The fitted probabilities are about 0.1012 and 0.1615. The difference is about 6.04 percentage points. Relative to the first probability it is about 59.7%. These are fitted comparisons across applicants.

```text
. regress deny pir, vce(robust)

------------------------------------------------------------------------------
             |               Robust
        deny | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
         pir |   .6035349   .0984826     6.13   0.000     .4104144    .7966555
       _cons |  -.0799096   .0319666    -2.50   0.012    -.1425949   -.0172243
------------------------------------------------------------------------------
```

### 53. The LPM error variance is generally unequal

> **Previous**  A rise from 30% to 40% predicts about 6 more denials per 100 applicants.  
> **Next**  How do we calculate the average squared error at two denial probabilities?  

Squaring zero or one leaves it unchanged. Variance is the mean square minus the squared mean, here \(p-p^2\). A robust standard error cannot keep a straight line between zero and one.

For a zero-or-one outcome, squaring Y leaves it unchanged. At a fixed X, its mean and mean square both equal the event probability p. Variance is the mean square minus the squared mean, giving p minus p squared, or p times one minus p.

At p equal to 0.10 the variance is 0.09. At p equal to 0.50 it is 0.25. The outcome's conditional spread therefore changes as the probability changes. If the linear probability mean is correctly specified, its error inherits this unequal conditional variance. Robust standard errors are then appropriate under the relevant sampling and large-sample conditions. They address uncertainty. They do not keep a fitted straight line between zero and one or repair a misspecified mean.

Binary outcome
\(Y^2=Y\)

Conditional variance
\(\operatorname{Var}(Y\mid X)=p(X)\bigl[1-p(X)\bigr]\)

At a 10% probability
\(0.10(1-0.10)=0.09\)

At a 50% probability
\(0.50(1-0.50)=0.25\)

### 54. How does a binary error change with the fitted mean?

> **Previous**  A zero-or-one outcome varies most when each outcome is equally likely.  
> **Next**  How can we tell whether the model predicts scores for new districts?  

Suppose the conditional chance of denial is \(p\). The error is the actual indicator minus \(p\).

The error takes values \(1-p\) and \(-p\) with probabilities \(p\) and \(1-p\).

Calculate the average squared error at \(p=0.1\) and \(p=0.5\).

**Solution**

The conditional variance is \(p(1-p)\). It rises from 0.09 to 0.25. A constant error variance is implausible when probabilities vary substantially.

### 55. Can we predict a district left out of fitting?

> **Previous**  A denial probability of 0.5 gives more error variation than 0.1.  
> **Next**  Why is a new score harder to predict than a mean score?  

Return to district scores. Fitting estimates coefficients. Tuning chooses a model setting using prediction errors within the training data. Keep a separate test group for the final accuracy check.

Suppose a ministry wants a score prediction for another district from the same historical population. A prediction uses available characteristics to forecast an outcome. We reserve 140 of the 420 districts as a test sample and fit using the other 280, the training sample. Test outcomes will be used only to evaluate frozen predictions.

Start with three predictors. Use the staffing ratio, the share of English learners and district income. Then add squares and products of those predictors. A flexible model can start to fit the noise in our training sample. This is overfitting. It can improve the fit on the training districts without helping us predict scores for new districts. To predict a future year, we would need to test our predictions on later observations.

Training: 280 districts for fitting and tuning.

Test: 140 districts kept out of fitting and tuning.

The base model uses three predictors. The expanded model uses nine columns chosen before testing.

### 56. Predicting a mean and predicting a new outcome have different uncertainty

> **Previous**  We reserve 140 districts to test predictions made using the other 280.  
> **Next**  Should a prediction method favor income in dollars over income in thousands?  

A ministry asks for the average score at a given staffing ratio and for the score of one new district at that ratio. Both predictions are 650. Should both have the same margin of error?

You have predicted six hundred fifty points. The ministry asks how far off that prediction could be. First ask what they are trying to predict.

For the average score of districts with these inputs, only the fitted mean needs to be estimated. Suppose its variance across samples is four. Its standard error is two score points.

For a single new district, even a perfectly known mean would leave an individual error. Suppose that error is independent of the fitting sample and has variance nine. Recall the variance of a difference. Independence makes the covariance zero, so the two variances add to thirteen.

Take the square root. We get about three point six score points. A prediction interval for the new district has to allow for both sources of uncertainty. Which one could remain even with a huge training sample?

Assume a correct mean model. The fitted mean has variance 4 in squared score points. Its standard error is \(\sqrt{4}=2\) points.

The new district has its own error. Assume it is independent of the fitted sample and has variance 9. The prediction error has variance \(4+9=13\).

The prediction error has standard deviation \(\sqrt{13}\approx3.61\) points. At the same reference multiplier, the prediction interval is wider.

**Practice:** Suppose a larger training sample cuts the variance of the fitted mean from 4 to 1. The new error variance stays at 9. What changes?

**Explanation:** The standard error of the fitted mean falls to 1 point. The new prediction error still has standard deviation \(\sqrt{1+9}\approx3.16\) points.

### 57. What does a change of units cost?

> **Previous**  A new outcome adds its own random error to uncertainty about the mean.  
> **Next**  Can nearly identical training predictions hide very different slopes?  

In Week 2 we could rescale an input and keep the same predictions. Try this with income. What if we charge the model for the size of the coefficient?

Suppose income rises by a thousand dollars. A slope of two points per thousand dollars is just two thousandths of a point per dollar. The prediction is identical. A penalty is an extra cost for large coefficients. Would it treat those two numbers alike? No. Measure predictors in comparable units using the training data before you penalize their coefficients.

A slope of \(2\) per thousand dollars is \(0.002\) per dollar. Either predicts 2 more points for a thousand-dollar increase.

A penalty adds a cost based on coefficient size to the fitting objective. Units now matter even if predictions agree.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=07&mode=class&page=57&v=9f05888e8466).

**Practice:** With the same penalty multiplier, which slope pays a larger squared penalty?

**Explanation:** \(2^2=4\) exceeds \(0.002^2=0.000004\). Use training means and standard deviations to center and scale predictors. Reuse those values on new data.

### 58. Why accept a slightly worse fit?

> **Previous**  Put predictors on comparable scales using training data before penalizing coefficients.  
> **Next**  How can a penalty stabilize a model with closely related predictors?  

Standardize each input by subtracting its training mean and dividing by its training standard deviation. For two nearly identical inputs, compare slopes of 6 and −4 with slopes of 1 and 1.

Why might we pay for large slopes? Imagine two predictors that move almost together after we put them on a common scale. When both equal one, slopes of six and minus four add two to our prediction. Slopes of one and one give the same two. But if the first predictor alone rises by a tenth, the two predictions move very differently. Now add the squares of the slopes. Which pair costs more? If both pairs fit equally well, which pair does this penalty favor?

When both predictors equal one, each pair adds 2 to the prediction. If the first input rises by 0.1, the first prediction rises by 0.6 and the second by 0.1.

Price the size of the slopes by adding their squares. The first pair costs \(36+16=52\). The second costs \(1+1=2\).

**Practice:** If the predictors were identical on every training row, which pair would a positive squared penalty favor? Does this settle which predicts better on new data?

**Explanation:** With the same fit, the smaller penalty favors 1 and 1. We need new observations to check prediction accuracy.

### 59. Ridge shrinks coefficients with a squared penalty

> **Previous**  When predictors almost coincide, large opposite slopes can cancel in the training data.  
> **Next**  Why should a penalty care whether we measure income in dollars or thousands?  

A row \(i\) has outcome \(y_i\). The predictor \(z_{ij}\) is column \(j\) with its training mean subtracted and divided by its training standard deviation. The intercept is \(a\), the slopes are \(b_j\) and \(\lambda\ge0\) sets the penalty strength.

When two predictors are almost identical, their slopes can move in opposite directions with little change in the prediction. Read the inner sum first. Add the nine predictor contributions for one district. Include the intercept and subtract the prediction from the observed score. Now add the squared errors across training districts. Divide by twice the number of training districts. That gives half the mean squared error, which is the loss in the first equation.

Ridge adds the sum of squared slopes times half the penalty weight, lambda. Leave the intercept alone. Use training means and standard deviations to put inputs on comparable scales. With one predictor a higher penalty shrinks the slope. With several, one slope can grow even though the sum of squared slopes cannot increase.

Mean squared loss scaled by ½
\(L(a,b)=\frac{1}{2n}\sum_i(y_i-a-\sum_j b_jz_{ij})^2\)

Ridge adds a penalty
\(L(a,b)+\frac{\lambda}{2}\sum_j b_j^2\)

Use training means and scales. A higher \(\lambda\) cannot increase the sum of squared slopes. A single slope can grow. Leave the intercept unpenalized.

### 60. Why must the training scales be comparable?

> **Previous**  Ridge charges a cost for large squared slopes and leaves the intercept alone.  
> **Next**  How can a penalty remove a predictor from the fitted model?  

A model uses income in dollars. A colleague measures the same income in thousands of dollars.

To give identical predictions the colleague needs a coefficient 1,000 times as large.

How would a squared penalty treat the same fitted contribution?

**Solution**

Its contribution to the penalty would grow by a factor of a million. Standardize using the training mean and standard deviation, and apply those same numbers to validation and test rows.

### 61. Lasso can set a predictor coefficient to zero

> **Previous**  Scaling income using training data makes its penalty independent of units.  
> **Next**  What happens to a slope of 0.8 under two different penalty strengths?  

Standardize one predictor \(z\) to training mean zero and \(n^{-1}\sum_i z_i^2=1\). Suppose its least squares slope is 0.8. Ridge (R) charges for squared slopes. Lasso (L) charges for absolute sizes. Move the penalty and watch which slope reaches zero.

Lasso changes the penalty from squared slopes to their absolute values. Absolute value measures magnitude without a sign. The corner of this cost at zero allows an estimated slope to become exactly zero. Thus lasso can select a smaller set of predictor columns, while ridge usually retains all of them with smaller magnitudes.

In our one-standardized-predictor illustration, the OLS slope is 0.8. At lambda 0.3 the ridge slope is about 0.615 and the lasso slope is 0.5. At lambda 0.8 the lasso slope reaches zero.

Now double the penalty to one point six. The ridge coefficient gets smaller again, while the lasso coefficient stays at zero.

These are transparent teaching calculations, not the district estimates. The same numerical lambda does not imply equal complexity across the two penalties. With correlated columns, dropping one column does not establish that its underlying economic variable is irrelevant or has zero causal effect.

Lasso objective: \(L(a,b)+\lambda\sum_j|b_j|\).

One standardized predictor: \(\widehat b_R=0.8/(1+\lambda)\), \(\widehat b_L=\max(0.8-\lambda,0)\).

These paths show how the penalties work. The fitted model uses nine correlated columns.

### 62. Which penalty sets the coefficient to zero?

> **Previous**  Lasso penalizes absolute slopes and can shrink one all the way to zero.  
> **Next**  How do we choose a penalty while protecting the 140 test districts?  

For the standardized single predictor, start from an unpenalized slope of 0.8.

Use \(\lambda=0.4\) and \(\lambda=0.8\). For each value compare \(0.8/(1+\lambda)\) with \(\max(0.8-\lambda,0)\).

Which method drops the predictor at the larger penalty?

Penalty | 0 | 0.4 | 0.8
--- | --- | --- | ---
Ridge | 0.8 | ? | ?
Lasso | 0.8 | ? | ?

**Solution**

Penalty | 0 | 0.4 | 0.8
--- | --- | --- | ---
Ridge | 0.8 | 0.571 | 0.444
Lasso | 0.8 | 0.4 | 0

Ridge gives about 0.571 and 0.444. Lasso gives 0.4 and zero. These formulas depend on a single standardized predictor and the stated loss scaling.

### 63. Choose the penalty inside the training sample

> **Previous**  The two penalties can leave different slopes for the same predictor.  
> **Next**  What if the test error is larger than the error we saw during validation?  

Reserve 140 districts for testing. Start with split_setup.do only. Leave prediction.do and the weekly replay closed.

Set aside one hundred and forty districts for the final test. Divide the other two hundred and eighty districts into five groups, called folds. Fit on four folds and validate on one. Rotate the validation group until each fold has served once. Learn means and scales on the fitting rows each time.

Start with the first fold in orange. Switch to the second and estimate the training means again. On the third fold, compare the penalties on the same validation cases. Move to the fourth. The separate test sample stays untouched. By the fifth, every training district has served once in validation.

Choose the penalty that gives the lowest average validation error. Refit on all training districts. Freeze the model before looking at the test outcomes. How do we measure the test error? Square each prediction error and average the squares. Take the square root to return to score points. This is the root mean squared error.

Stop here. Run only the split setup. Write down your training restriction and count the test districts. Fit one model, check which rows entered the fit and calculate its test error. Explain what would go wrong if you chose the penalty on the test districts. Then compare the prediction errors for the same test districts. Would the extra variables change your choice of model?

Divide the 280 training districts into five groups called folds. Fit and scale on four. Check predictions on the remaining fold, called validation. Rotate so each fold serves once.

Choose the penalty with the lowest average validation loss and refit on all training districts.

Score frozen predictions on the separate 140-district test sample.

[Practice Q07.3](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=7&q=07.3)

**Practice:** Record the estimation restriction and test count. Fit one model and calculate its test error in score points. Explain why tuning on the test observations would distort the comparison.

### 64. Which prediction error should guide the choice?

> **Previous**  Each training group takes a turn evaluating predictions from the other four.  
> **Next**  How well did four models predict the same 140 district scores?  

Consider a separate example. Two penalties give average validation losses of 12 and 10. Nobody has used the test outcomes.

Choose one penalty and fit it again using all training rows.

If test loss is 14, should you return to the test rows to choose another penalty?

**Solution**

Choose the second penalty and report 14 as its test loss. Repeated choices on those rows turn them into validation data and leave no independent check.

### 65. Compare actual predictions on the same held-out districts

> **Previous**  Changing the penalty after seeing test results spoils the independent check.  
> **Next**  Can a prediction model tell us which variables to control for?  

Root mean squared error (RMSE) is the square root of the average squared prediction gap. Smaller means more accurate on these 140 districts. Report errors in score points.

Read the four bars for the same 140 test districts. Three-predictor OLS gives 9.992 score points of root mean squared error. Expanded OLS gives 9.906, ridge gives 9.886 and lasso gives 9.991. Lower means smaller prediction errors under this measure. Ridge comes out slightly ahead on this split.

In the do-file, elasticnet with alpha zero chooses the squared ridge penalty. Lasso linear uses the absolute-value penalty. Alpha here is Stata's setting for the type of penalty. The size of each penalty was chosen in training, before looking at these test scores.

Report the common split, the error measure and the small differences you observe. These results answer which fitted model predicts better on this test set. A causal staffing effect would require an argument about how staffing was assigned.

Same training/test split and the same outcome scale for every model.

Choose the penalty within the training sample. Evaluate the selected model on the test sample.

No test-error ranking identifies a causal staffing effect.

**Practice:** If the model with the smallest training error loses on the 140 test districts, which result speaks to predicting another district? Would one split settle the ranking?

**Explanation:** The untouched test group better represents performance on new districts from the same population. A different split could reverse a close ranking. If we tune the model again using those 140 outcomes, we need fresh data to evaluate the revised choice.

### 66. Predictive selection does not choose a causal adjustment set

> **Previous**  Ridge had the smallest error on this split, but the differences were small.  
> **Next**  What problems remain after we choose how to fit the relationship?  

Return to the DAG when the question changes from prediction to intervention.

The selected lasso retains some income and language columns and drops others. It may retain an interaction while dropping its main column. This reports a penalized prediction choice conditional on the other candidate columns, not a test that a structural staffing effect is zero.

If our question is a staffing intervention, begin again with its causal target and the DAG. A required pre-treatment confounder cannot be removed solely because prediction lasso gives it zero weight. A mediator or collider does not become a suitable causal control because it improves prediction. Ordinary p-values computed after using the same data to select predictors also need separate justification. Specialized inferential lasso methods use additional procedures and assumptions. Our short component concerns prediction and the disciplined evaluation of new observations.

Prediction selection depends on the candidate columns, penalty and sample.

Causal controls follow the target and a defensible identification argument.

Keep prediction accuracy separate from evidence about an intervention.

**Practice:** Can prediction lasso justify removing a necessary confounder?

**Explanation:** No. Causal controls follow the intervention target and identification assumptions.

### 67. From flexible models to variance and data problems

> **Previous**  Selecting good predictors alone cannot establish a causal staffing effect.  
> **Week 8**  How do we measure uncertainty when groups have different error spreads?  

Choosing a curve, a group comparison or a prediction rule still leaves questions about the data.

We have extended linear regression with logs, curvature, group indicators and interactions. The short prediction extension separated fitting data from evaluating predictions on held-out districts. These tools answer different tasks and do not choose the causal control set for us.

Next we examine unequal error variance, weighting, measurement error and sample selection. Those problems affect different parts of the empirical argument, so each needs a response that matches its cause.

How should we respond if errors vary across districts, staffing is recorded poorly or some districts never report scores?

## Appendix

Further examples, practice and technical derivations for study after class.

### 68. Quadratic slope

> **In class**  Unequal error variance and data problems call for different checks.  
> **Next**  How should we judge the peak on the fitted score curve?  

Distinguish the slope at one value of X from the gain over several units.

For \(\widehat{score}=500+8X-0.2X^2\), give the slope at \(X=10\) and the turning point. What must be checked before using the turning point?

Differentiate the fitted curve, substitute the requested starting X, and distinguish a local slope from a finite change.

**Practice:** For \(\widehat{score}=500+8X-0.2X^2\), give the slope at \(X=10\) and the turning point. What must be checked before using the turning point?

### 69. Quadratic slope: explanation

> **Previous**  The exercise asks about the slope at 10 hours and the location of the peak.  
> **Next**  How does adjusted fit account for adding another predictor?  

A quadratic has a different slope at each starting value.

The slope is \(8-0.4X\), which equals 4 at \(X=10\). The turning point is \(X=20\), a maximum because the squared coefficient is negative. Check that \(X=20\) lies within the observed and substantively meaningful range. Extrapolated turning points are unreliable.

The slope is \(8-0.4X\), which equals 4 at \(X=10\). The turning point is \(X=20\), a maximum because the squared coefficient is negative. Check that \(X=20\) lies within the observed and substantively meaningful range. Extrapolated turning points are unreliable.

### 70. Adjusted R squared changes the fit penalty, not the identification argument

> **Previous**  The curve peaks at 20 hours, where we need data to support the prediction.  
> **Next**  Which paths should we check after logging income and prices?  

With \(n\) rows and \(p\) fitted coefficients, compare residual loss per remaining degree of freedom with the variation per degree of freedom around the mean. An extra column reduces \(n-p\).

Ordinary R squared cannot decrease when extra columns are added to a least-squares regression on the same sample. Adjusted R squared compares residual variation per residual degree of freedom with total variation per total degree of freedom. It can fall when an extra regressor improves fit too little relative to the lost degree of freedom.

Here p counts all coefficients including the intercept, and n is the common sample size. Neither fit statistic chooses a causal adjustment set, and values from different outcomes or samples need not be comparable. The confounder, mediator and collider distinctions still determine the causal comparison. Held-out prediction is another criterion again: it evaluates predictions on observations excluded from fitting.

\(\overline R^2=1-\dfrac{SSR/(n-p)}{SST/(n-1)}\).

An added regressor can raise \(R^2\) and lower adjusted \(R^2\).

Use the same outcome and sample. Justify the control set separately.

### 71. DAG practice: logs and a common cause

> **Previous**  A better fit can still leave the relevant causal question unanswered.  
> **Next**  Why does the common cause remain after we change the scale?  

Redraw the common cause after changing the measurement scale. Which arrows would disappear?

Neighborhood characteristics influence local income and retail prices. Would replacing prices and income by their logarithms close the common-cause route? Explain the distinct roles of the graph and the functional form.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=07&mode=class&page=71&v=9f05888e8466). Trace the paths and explain why each one is open or blocked.

**Practice:** Neighborhood characteristics influence local income and retail prices. Would replacing prices and income by their logarithms close the common-cause route? Explain the distinct roles of the graph and the functional form.

### 72. DAG practice: logs and a common cause: explanation

> **Previous**  The retail story links neighborhood conditions to income and prices.  
> **Next**  How can we extend a comparison from one group to two?  

Taking logarithms leaves the common cause in place.

The route \(X\leftarrow C\rightarrow Y\) remains. A numerical transformation does not remove the economic mechanism represented by C. A better fit or a convenient elasticity therefore does not establish causal income variation.

The graph states the proposed causal relationships and helps assess controls or alternative designs. The equation chooses how a given comparison is represented numerically and which finite or local contrast is reported. An applied analysis needs both a defensible comparison and a useful specification.

The route \(X\leftarrow C\rightarrow Y\) remains. A numerical transformation does not remove the economic mechanism represented by C. A better fit or a convenient elasticity therefore does not establish causal income variation. The graph states the proposed causal relationships and helps assess controls or alternative designs. The equation chooses how a given comparison is represented numerically and which finite or local contrast is reported. An applied analysis needs both a defensible comparison and a useful specification.

### 73. From curvature to indicators and interactions

> **Previous**  The log changes how we measure prices without removing the common cause.  
> **Next**  How would you calculate the slopes near and far from a border?  

Compare stores near and far from a border. Let \(X\) measure local income in tens of thousands and \(Y\) the price in dollars. Could the price slope differ by location?

The retail example showed why a level difference, a log difference and a local slope answer different questions. A functional form should express a useful comparison over the observed range, with its units stated.

We have already allowed slopes to differ across groups. Recall how we did it. An indicator tells us which group a district belongs to. An interaction lets the staffing slope vary by group. Use these ideas in the next example to compare locations near and far from a border.

Use the same substitution as in the district model to compare locations near and far from a border.

### 74. Interaction contrast

> **Previous**  A group indicator and its product with an input let us compare slopes.  
> **Next**  What does the product term tell us about the two border slopes?  

Set \(\mathrm{near}=0\) for locations far from the border and \(\mathrm{near}=1\) for locations near it.

In \(Y=a+0.4X-0.9(X\times near)+c\,near+u\), near is 0 or 1. What are the x slopes far from and near the border?

This constructed border example uses the same zero-or-one substitution as the school-group model. Set near to zero and then one. Keep the intercept shift separate from the slope change.

**Practice:** In \(Y=a+0.4X-0.9(X\times near)+c\,near+u\), near is 0 or 1. What are the x slopes far from and near the border?

### 75. Interaction contrast: explanation

> **Previous**  The border indicator takes the value one for nearby locations.  
> **Next**  How would you find the uncertainty of the higher-share staffing slope?  

The interaction measures the difference between the two slopes.

Far: 0.4. Near: \(0.4-0.9=-0.5\). The interaction is the difference in slopes, −0.9. The near-group intercept shift c is a different quantity.

Far: 0.4. Near: \(0.4-0.9=-0.5\). The interaction is the difference in slopes, −0.9. The near-group intercept shift c is a different quantity.

### 76. Uncertainty of a sum

> **Previous**  The far slope is 0.4 and the near slope is −0.5 in this example.  
> **Next**  How does a negative covariance affect the uncertainty of that sum?  

The higher-share slope is the sum of two estimates. How can we measure uncertainty about this sum?

In the lesson’s interaction model, the higher-group staffing slope is beta one plus beta three. Can its standard error be obtained by adding the two coefficient standard errors?

Use the variance of a sum. A negative covariance can make the sum more precise than a calculation that ignores co-movement.

**Practice:** In the lesson’s interaction model, the higher-group staffing slope is beta one plus beta three. Can its standard error be obtained by adding the two coefficient standard errors?

### 77. Uncertainty of a sum: explanation

> **Previous**  The district calculation combines two estimates from the same regression.  
> **Next**  Which quantity should a policy memo report for a staffing comparison?  

You also need to know how the two estimates move together across samples.

No. Add their variances and twice their covariance, then take the square root. With variances 0.04 and 0.09 and covariance −0.03, the result is the square root of 0.07, about 0.265. Stata’s lincom uses the fitted covariance matrix for the actual model.

No. Add their variances and twice their covariance, then take the square root. With variances 0.04 and 0.09 and covariance −0.03, the result is the square root of 0.07, about 0.265. Stata’s lincom uses the fitted covariance matrix for the actual model.

### 78. Build an empirical comparison before reading stars

> **Previous**  Negative covariance reduces the variance of the sum for fixed variances.  
> **Next**  What could go wrong if we hold skills fixed after job training?  

Stars mark p-value thresholds in some tables. Choose the comparison first, then report its estimate and interval.

For each question, write the required expression: a reference slope, a second-group slope, a slope difference or a group gap at a stated X. Then use the fitted covariance to test or interval that quantity. This keeps the analysis tied to the question rather than the arrangement of rows in the output.

In a policy memo, report a feasible change within each group and the evidence for any difference between them. Explain the adjustment and identifying assumptions. A clear comparison can remain useful even if uncertainty is too large to conclude that the group effects differ.

For each question, write the required expression: a reference slope, a second-group slope, a slope difference or a group gap at a stated X.

In a policy memo, report a feasible change within each group and the evidence for any difference between them.

### 79. DAG practice: a binary treatment still needs a control argument

> **Previous**  A useful estimate and interval refer to the same feasible change.  
> **Next**  Which paths change when we compare people with equal skills after training?  

Is the proposed control measured before participation or produced by it?

A program affects earnings in two ways. It has a direct effect and also builds skills that affect earnings. Prior ability affects both skills and earnings. Suppose participation is initially independent of ability. What two paths change when you hold skills fixed? Would adding a group interaction solve either problem?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=07&mode=class&page=79&v=9f05888e8466). Try an available control and trace which routes open or close.

**Practice:** Training affects skills and earnings. Skills also affect earnings. Prior ability affects both skills and earnings. Suppose participation is initially independent of ability. What two changes can occur when we hold skills fixed? Would a group interaction resolve them?

### 80. DAG practice: a binary treatment still needs a control argument: explanation

> **Previous**  The example asks how skills connect training, prior ability and earnings.  
> **Week 8**  How do we measure uncertainty when groups have different error spreads?  

Trace which part of the program effect would be removed by conditioning.

Conditioning on skills blocks the mediated program route \(X\rightarrow M\rightarrow Y\). It can also open \(X\rightarrow M\leftarrow U\rightarrow Y\), where skills are a collider and ability influences earnings. A regression can consequently mix a changed target with new selection.

A group interaction changes the specified shape or subgroup slope. It does not automatically supply the missing causal control argument. Define the intervention and whether its total or a suitable direct effect is wanted, then assess assignment and mediator–outcome assumptions before interpreting the interaction causally.

Conditioning on skills blocks the mediated program route \(X\rightarrow M\rightarrow Y\). It can also open \(X\rightarrow M\leftarrow U\rightarrow Y\), where skills are a collider and ability influences earnings. A regression can consequently mix a changed target with new selection. A group interaction changes the specified shape or subgroup slope. It does not automatically supply the missing causal control argument. Define the intervention and whether its total or a suitable direct effect is wanted, then assess assignment and mediator–outcome assumptions before interpreting the interaction causally.

## Worked example · Does one more year always pay the same?

**Class slide 15**  Use the same one-unit comparison at two starting points on a curved wage profile.

Predicted hourly pay in dollars after x years is 10 plus 2 times x minus 0.05 times x squared. Compare workers whose other inputs are equal.

Who gains more from one additional year, a worker at year 2 or year 10?

Compare the same one year increase in experience at two starting points. The squared term makes the predicted gain smaller for the more experienced worker.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=07&slide=11&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  How does one extra hour change predicted output in a production model?
