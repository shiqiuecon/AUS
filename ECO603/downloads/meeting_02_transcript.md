# 02. Simple regression: estimation, units and fit

Fit a line and report what a realistic change in its predictor would imply.

## Core lesson

### 01. Make the first regression model explicit

Define the regression equation, its coefficients and the error term.

We now turn from a causal model to a statistical description of district scores. A regressor is a variable used to explain or predict an outcome. Our first regressor is the student–teacher ratio X. The outcome Y is the district score. In the population equation, beta zero is an intercept, the height of the line at X equal to zero, and beta one is a slope. These unknown numbers are the model coefficients. The error u collects the outcome variation outside that specified line.

If the mean error is zero at every X, the line describes the conditional mean: the average score among districts at that ratio. This is an assumption about the population, not a consequence of fitting a line. A causal interpretation needs the additional intervention and assignment argument developed above. Estimation means choosing coefficient values using the sample data. An estimator is the calculation rule. An estimate is the numerical result from one sample. The sample fit uses these estimated coefficients, written with hats, and gives a fitted score for each district. A residual is its observed score minus that fitted score. Unlike the population error, we can calculate it after estimation.

Population model
\(Y_i=\beta_0+\beta_1 X_i+u_i\)

Mean assumption
\(E(u_i\mid X_i)=0\)

Fitted value
\(\widehat Y_i=\widehat\beta_0+\widehat\beta_1 X_i\)

Residual
\(e_i=Y_i-\widehat Y_i\)

### 02. A population conditional mean is different from a fitted sample line

Same sample line, shorter symbols. \(b_j=\widehat\beta_j\) for \(j=0,1\) and \(\widehat u_i=e_i\).

Start with the population equation. Beta zero and beta one are the unknown intercept and slope. These fixed features of the population model are called parameters. The error u is the part of a district's score left after its population line is subtracted. If this error averages to zero among districts with the same staffing ratio, that line gives the average score at each ratio. An average at a stated ratio is a conditional mean.

We now write b for an estimated coefficient and u hat for the same residual we called e. Now look at the fitted sample line. It uses b zero and b one, the coefficients estimated from the districts we observed. For district i, plug its ratio into that fitted line. Subtract the fitted score from the observed score to get its residual. We can calculate the residual from the data. Calculating the population error would require the unknown population coefficients.

Population model
\(Y=\beta_0+\beta_1 X+u\)

Mean assumption
\(E[u\mid X]=0\)

Conditional mean
\(E[Y\mid X=x]=\beta_0+\beta_1 x\)

Fitted value
\(\widehat Y_i=b_0+b_1 X_i\)

Residual
\(\widehat u_i=Y_i-\widehat Y_i\)

### 03. Inspect variables before running the model

Check the data, then use a saved do-file to reproduce the estimates.

Before fitting the model, inspect what each column records. summarize reports the number of nonmissing observations, the mean, the standard deviation, and the smallest and largest values. The mean is the arithmetic average. The standard deviation describes how far values typically spread around that mean, in the variable's own units. It describes differences across districts, not uncertainty about a regression coefficient.

Check that score is a score in points, str is students per teacher and el is a percentage rather than a fraction. Then run the first regression. regress names the outcome first and the regressors afterward. This lesson focuses on the coefficients. Uncertainty options and the other regression columns will receive a systematic introduction in Meeting 05.

Check observation counts, units, ranges and missing values.

Enter the outcome first and the regressors after it.

### 04. A slope is a change with units

A reduction in the student–teacher ratio is a negative change.

Suppose the ministry cuts the ratio from twenty two students per teacher to twenty. Which number comes first in the subtraction? Delta means change. Compute the new ratio minus the old one, so delta X is minus two. Now multiply by the slope to predict the change in score.

Here the slope is about minus 2.280 score points per additional student per teacher. Moving from 22 to 20 gives delta X equal to minus two. Multiplying the two negative numbers gives about 4.56 more fitted score points. On the graph we move left and up.

Check the units and the target. The result compares two positions on the fitted line in score points. A claim about what a hiring policy would do needs the causal comparison developed earlier. Try the three-unit increase in the question, then check the explanation.

Change in the ratio
\(\Delta X=20-22=-2\)

Fitted score change
\(b_1\Delta X\approx(-2.28)(-2)=4.56\)

Moving left on a downward-sloping line raises the fitted score. A hiring effect requires a credible causal comparison.

**Practice:** Use the same slope to calculate the fitted score change when the ratio rises from 20 to 23.

**Explanation:** The change in the ratio is +3. The fitted score change is 3×(−2.279808), about −6.84 score points. Moving right along the downward-sloping line lowers its fitted score.

### 05. Choose a line by its errors

Ordinary least squares (OLS) minimises a loss, the sum of squared residuals labelled SSR in the graph.

Tilt the line. Which slope fits the districts best? The graph reports S S R, the sum of squared residuals. For each district, subtract the fitted score from the observed score. Square the difference and add the squares across all districts.

A residual of four contributes sixteen. Minus two contributes four. Both misses count. For each slope, the line through the sample averages gives the smallest sum. Ordinary least squares chooses the slope that makes this sum as small as possible.

### 06. Follow one residual

For one district, compare the observed score with the score on the line.

Choose one district with the graph control. Its dot is the observed score. To find its fitted score, move vertically to the line while keeping the same ratio on the horizontal axis. The distance from the fitted score to the observed score is the residual introduced in our equation.

Predict its sign before revealing the segment. A dot above the line has a positive residual because the observed score is higher than the fit. A dot below the line has a negative residual. For example, an observed score of 670 and a fitted score of 665 give a residual of +5 points. Its squared contribution to the OLS loss is 25 squared score points. These numbers illustrate the calculation. The plotted district uses its actual data.

Now choose another district and repeat the steps. The same rule applies to every dot, and OLS adds all the squared contributions. This connects the graph to the formula \(e_i\)=\(Y_i\)−\(\widehat Y_i\). It also shows why a residual is a prediction difference for one observation, rather than the effect of changing staffing. We can now ask how all the observations combine to determine the slope.

### 07. Calculate the OLS slope from the data

Read \(\sum_i\) as “add over all districts”. A bar denotes a sample average.

Start with the numerator. Subtract the average ratio from each district's ratio and the average score from its score. A bar denotes a sample average. Multiply the two deviations to get a cross-product, then add those products. A ratio above average paired with a score below average contributes a negative product.

The denominator adds the squared ratio deviations. Divide the numerator by this denominator to obtain the slope. Negative products dominating the numerator give a downward slope.

Now get the intercept. Subtract the slope times the average ratio from the average score. This puts the line through the two sample averages. Finally check the available variation. Without variation in the ratio the denominator is zero, and the data cannot determine a separate slope.

The same formula applies to a binary regressor, a variable coded zero or one. In a simple regression with an intercept and both groups present, the fitted slope equals the observed average outcome in group one minus the observed average in group zero. The study design determines whether that gap measures a causal effect. The next slide derives these calculations from the loss we minimise.

\(b_1=\dfrac{\sum_i(X_i-\overline X)(Y_i-\overline Y)}{\sum_i(X_i-\overline X)^2}\)

\(b_0=\overline Y-b_1\overline X\)

Without regressor variation, the slope cannot be separately estimated.

For binary \(X\in\{0,1\}\), with an intercept and both groups present, \(b_1=\overline Y_{X=1}-\overline Y_{X=0}\).

### 08. The normal equations explain the slope formula

The normal equations give two checks on the best line. Each derivative measures how loss changes as one coefficient moves.

Let S be the sum of squared residuals. A derivative measures how this loss changes as one coefficient moves slightly, holding the other fixed. At the minimum each derivative is zero.

Differentiating with respect to the intercept gives a zero sum of residuals. Differentiating with respect to the slope gives a zero sum of X times the residual. The first condition implies the line passes through the sample means.

Substitute that intercept into each residual. We get centred Y minus the slope times centred X. Because the residuals sum to zero, we can subtract the mean of X from every X in the second condition.

Move the slope term to the other side and divide by the sum of squared deviations of X. We need variation in X for this division. These two checks describe how we fitted the line. They cannot establish a causal effect.

Loss
\(S(b_0,b_1)=\sum_i(Y_i-b_0-b_1 X_i)^2\)

Intercept condition
\(\dfrac{\partial S}{\partial b_0}=-2\sum_i\widehat u_i=0\)

Slope condition
\(\dfrac{\partial S}{\partial b_1}=-2\sum_i X_i\widehat u_i=0\)

Intercept
\(b_0=\overline Y-b_1\overline X\)

Substitution  \(0=\sum_i (X_i-\bar X)[(Y_i-\bar Y)-b_1(X_i-\bar X)]\)

Slope
\(b_1=\dfrac{\sum_i(X_i-\overline X)(Y_i-\overline Y)}{\sum_i(X_i-\overline X)^2}\)

### 09. A small calculation you can finish

Use three constructed districts to see the formula work.

Use the three constructed districts in the question. Their staffing ratios are 18, 20 and 22, and their scores are 680, 670 and 650. Work through the slope before opening the explanation.

Find the two sample averages. Subtract each average from its observations, multiply the paired deviations and add. Divide by the sum of squared staffing deviations. Then use the mean point to get the intercept.

Pause here to finish the calculation. When you are ready, check the three points. The staffing mean is twenty. Measure each score from the average score. The paired products add to minus sixty. Divide by eight to get a slope of minus seven and a half.

Plug each ratio into your line and subtract the fitted score from the observed score. Check that the residuals sum to zero, allowing for rounding. A zero residual sum checks the least-squares calculation. It cannot check whether staffing is related to the unobserved population error.

**Practice:** Find the slope, intercept, fitted scores and residuals for X=(18,20,22) and Y=(680,670,650).

**Explanation:** \(\bar X=20\), \(\bar Y=666\tfrac23\). The centred cross-products sum to \(-60\), the squared deviations of X to \(8\). Hence \(b_1=-60/8=-7.5\). \(b_0=816\tfrac23\). Fitted scores are 681⅔, 666⅔ and 651⅔. Residuals are −1⅔, +3⅓ and −1⅔. They sum to zero.

### 10. Zero conditional mean is stronger than zero covariance

An average restriction need not hold at every regressor value.

Variance measures spread. It is the average squared distance from a variable's mean. Covariance measures average co-movement. Subtract the two variables' means, multiply their deviations, and take the population average. Correlation divides this covariance by the two standard deviations when both are positive and finite. Its scale runs from minus one to one.

Suppose the population error has mean zero at every X. At a fixed X, multiplying that average error by X still gives zero. Averaging X times that conditional mean gives zero overall. The error also has mean zero overall, so the covariance between X and u is zero.

The converse need not hold. In the example, X is minus one, zero or one, each equally likely. The error is one third at both ends and minus two thirds in the middle. The products at the two ends cancel and the middle contributes zero. The covariance is zero even though the average error changes with X. Exogeneity names a stated restriction on the relationship between a regressor and the population error. Check the restriction your argument actually needs.

\(\operatorname{Cov}(X,u)=E[(X-EX)(u-Eu)]\).

\(E[u\mid X]=0\Rightarrow E[Xu]=E[XE(u\mid X)]=0\).

Counterexample: \(P(X=-1)=P(X=0)=P(X=1)=1/3\), \(u=X^2-2/3\).

### 11. With an intercept, fitted and residual variation add up

Use the same residual sum of squares (SSR) as on the graph.

Let S S T denote total variation around the mean. S S R is the sum of squared residuals, the loss you just changed on the graph. E S S is the explained sum of squares, measuring how much the fitted scores vary around the mean.

Each deviation from the mean equals a fitted deviation plus a residual. Square that sum. Ordinary least squares with an intercept makes the cross products add to zero. Summing leaves explained plus residual variation. R squared is therefore one minus the residual share, provided total variation is positive.

Return to our three districts. Predicting the mean for everyone gives a total sum of squares of about 466.67. Tilt the line through the mean point. Now measure the remaining vertical gaps. Their squares add to about 16.67, so the fitted line explains 450 of the original total.

Total variation
\(\mathrm{SST}=\sum_i(Y_i-\overline Y)^2\)

Residual variation
\(\mathrm{SSR}=\sum_i\widehat u_i^2\)

Explained variation
\(\mathrm{ESS}=\sum_i(\widehat Y_i-\overline Y)^2\)

With an intercept
\(\sum_i(\widehat Y_i-\overline Y)\widehat u_i=0\)

Decomposition
\(\mathrm{SST}=\mathrm{ESS}+\mathrm{SSR}\)

Share explained
\(R^2=1-\dfrac{\mathrm{SSR}}{\mathrm{SST}}\quad(\mathrm{SST}>0)\)

### 12. Rescaling a variable changes coefficients and preserves fitted values

Units belong to the coefficient, not to the fit.

Suppose staffing X is recorded in students per teacher, and define X star as c times X for a nonzero constant c. Replacing X with X star in the same regression divides its coefficient by c. Multiplying that coefficient by X star recovers the same contribution to every fitted score. For example, doubling the recorded staffing numbers halves their fitted slope.

If the outcome is multiplied by a positive scale factor a, its intercept, slopes, fitted values and residuals all scale by a. These are changes of measurement, not new economic evidence. Removing the intercept is different: it forces the fitted line through zero when X is zero. That imposes a restriction, and the centred fit decomposition need not hold. We will revisit uncertainty under rescaling after developing sampling uncertainty.

\(X^\star=cX\Rightarrow b_1^\star=b_1/c\), \(c\ne0\).

\(Y^\star=aY\Rightarrow b_0^\star=ab_0,\ b_1^\star=ab_1\), \(a>0\).

Rescaling preserves fitted values in the original units. Removing the intercept changes the model.

### 13. Read a genuine Stata result

Read the fitted coefficients and their units in the actual Stata display.

Stata has fitted the score line to the 420 districts. To focus on what we have learned, this display reports only the fitted coefficients. The command matrix list prints a rectangular table of numbers. e(b) is Stata's stored coefficient table. The column str refers to students per teacher. Its coefficient is minus 2.279808 score points per additional student per teacher. The _cons column is the intercept.

For a two-student reduction, the regressor change is minus two. Multiplying it by the slope gives about 4.56 additional fitted score points. This compares two locations on the fitted line, not the two potential outcomes of the same district. The complete regression output is available in the download. We introduce its uncertainty columns in Meeting 05, after explaining what repeated-sample uncertainty means.

\(\widehat\beta_1=-2.279808\) points per student per teacher

Fitted contrast: \((-2)(-2.279808)=4.559616\) points

```text
. quietly regress score str

. matrix list e(b), format(%10.6f)

e(b)[1,2]
           str       _cons
y1   -2.279808  698.932953
```

### 14. Calculate the policy-sized fitted difference

Stata’s display command multiplies the stored slope by the change in the ratio.

The displayed Stata command uses display to multiply the saved staffing coefficient by minus two. The notation _b followed by str in brackets retrieves the coefficient on students per teacher. A change from 22 to 20 has that minus-two weight.

The result is about 4.5596 score points. The intercept cancels when we subtract the two fitted scores. Stata's lincom command, introduced with inference, can also calculate this weighted coefficient and its uncertainty.

Compare the fitted difference with the four-point causal effect in our constructed model. The first describes district data. The second followed from explicitly specified mechanisms for the same district. To use the fitted number for a hiring decision, justify the link between those observed differences and the proposed intervention.

\(\Delta X=20-22=-2\)

\(\Delta\widehat Y=\widehat\beta_1\Delta X=4.559616\) points

```text
. display %10.6f -2*_b[str]
  4.559617
```

### 15. Logs provide a second measurement scale for a simple regression

The natural logarithm reverses exponentiation with base \(e\approx2.718\).

Take a positive price. Its natural logarithm tells us which power of the number e gives that price. The number e is about two point seven one eight. Raising e to that power brings us back to the price scale.

A difference in logs is the log of a ratio. If fitted log price rises by one tenth, raise e to the power of one tenth. We get a price ratio of about one point one zero five two.

Subtract one from that ratio and multiply by one hundred. That is a rise of about ten point five two percent in the exponentiated fit. In Week Seven we ask when this also describes a change in average prices.

Before leaving this lesson, try the second practice question. Predict what changing the units will do to the slope before running the regression.

For positive prices, \(d=\log P_1-\log P_0=\log(P_1/P_0)\).

If \(d=0.10\), then \(P_1/P_0=\exp(0.10)\approx1.1052\).

Percentage change in the exponentiated fit \(=100[\exp(d)-1]\approx10.52\%\).

Week 7 asks when this also describes the arithmetic mean.

[Practice Q02.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=2&q=02.2)

**Practice:** Predict the effect of measuring staffing in tens. Use the Stata check in the first two appendix slides or work the linked question once.

## Appendix

Further examples, practice and technical derivations for study after the core lesson.

### 16. Check the normal equations and fit decomposition

After fitting the line, check the residuals and the share of variation explained. What can those checks establish?

Estimate score on str with an intercept using schools.csv. Verify that the residual sum and staffing-residual cross-product are approximately zero, reconstruct SST and SSR, and recover R squared. Explain why these numerical identities do not establish exogeneity.

State the assumptions and units alongside the calculation.

**Practice:** Estimate score on str with an intercept using schools.csv. Verify that the residual sum and staffing-residual cross-product are approximately zero, reconstruct SST and SSR, and recover R squared. Explain why these numerical identities do not establish exogeneity.

Before refitting with staffing in tens of students per teacher, predict what changes. Verify the slope, fitted scores and fit measure.

### 17. Check the normal equations and fit decomposition: explanation

The residual checks verify the calculation. The assignment of teachers is a separate empirical question.

After fitting score on staffing with an intercept, check the sum of fitted residuals and the sum of staffing times the residual. Both are close to zero at machine precision. They follow from the way the line was fitted.

Next use each district to compute a squared deviation of score from its average and a squared residual from the line. Add each set separately. Divide the sum of squared residuals by the total sum of squares. Subtract that fraction from one to get R squared, about 0.0512. Use the same districts for both sums. These calculations verify the fit. Whether staffing is related to the unobserved population error calls for a separate argument about the districts.

OLS with an intercept makes the two sample cross-products zero up to numerical precision. Here SST is about 152109.594, SSR about 144315.484, and reconstructed R squared is about 0.0512401, matching Stata. The overleaf_technical.do reference demonstrates the calculation. These are consequences of minimisation, not evidence that the unknown population error has zero conditional mean.

## Worked example · How many score points?

In this new example, a fitted line predicts a district’s score from its students per teacher. Its slope is −2 score points per additional student per teacher.

What does moving from 22 to 20 predict?

The ratio falls by two students per teacher. Multiply that change by the negative slope, and the fitted score rises by four points.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&slide=14&v=985e255fbd7d&study=0d990f4ed824#example)
