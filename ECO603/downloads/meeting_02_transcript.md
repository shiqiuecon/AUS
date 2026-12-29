# 02. Simple regression: estimation, units and fit

Fit a line and report what a realistic change in its predictor would imply.

## Full class

### 01. Make the first regression model explicit

> **Week 1**  Districts differ in more than staffing. We first need to describe the pattern.  
> **Next**  Which part of a worker’s earnings falls outside the model’s line?  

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

### 02. What goes into the error term?

> **Previous**  A residual is the observed score minus the score that the sample line predicts.  
> **Next**  Can a model get the average right and still miss an individual score?  

Annual earnings are in thousands of dollars. Let \(X\) be years of school and \(Y\) earnings.

Suppose \(Y=8+2X+u\). A worker with 12 years earns 35.

Calculate the model’s linear part and the remaining amount.

**Solution**

The linear part is \(8+2(12)=32\). The gap is \(u=3\), or 3,000 dollars. The equation alone cannot tell us whether experience, ability or chance explains it.

### 03. Which average does the line describe?

> **Previous**  The earnings gap alone cannot tell us which factors caused it.  
> **Next**  How does a population error differ from a sample residual?  

Can a model get the average right and still miss an individual score?

At twenty students per teacher, suppose the only two possible scores are sixty and eighty, each equally likely. Their average is seventy. This is a conditional mean because we have fixed the staffing ratio. Could we observe a score of eighty even if our model gets that mean exactly right? Yes. An individual outcome can differ from its group average.

At \(X=20\) students per teacher, scores \(Y=60\) and \(Y=80\) are equally likely.

The conditional mean is the average at that value of \(X\). Here \(E[Y\mid X=20]=70\).

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=3&v=ec6251a7b087).

**Practice:** If the true conditional mean is 70, what does an observed score of 80 imply?

**Explanation:** The outcome is 10 points above its group mean. One observation does not establish a mistake in the mean model.

### 04. A population conditional mean is different from a fitted sample line

> **Previous**  Individual scores can differ from a correctly modeled group average.  
> **Next**  How do we compare average earnings at two schooling levels?  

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

### 05. Calculate a mean at each schooling level

> **Previous**  We can calculate residuals once we have fitted the line to our sample.  
> **Next**  Can two groups have the same average error but different spreads?  

Return to earnings in thousands of dollars. Two workers have 12 years of school and earn 28 and 36. Two other workers have 14 years and earn 30 and 42.

The first mean is \((28+36)/2=32\). Calculate the second.

How large is the difference per additional year between these two means?

Years | Earnings 1 | Earnings 2 | Mean earnings
--- | --- | --- | ---
12 | 28 | 36 | 32
14 | 30 | 42 | ?

**Solution**

Years | Earnings 1 | Earnings 2 | Mean earnings
--- | --- | --- | ---
12 | 28 | 36 | 32
14 | 30 | 42 | 36

The second mean is 36. The change is \((36-32)/(14-12)=2\) thousand dollars per year. We compared different workers.

### 06. Does every worker lie on that line?

> **Previous**  Dividing the earnings gap by the schooling gap gives a change per year.  
> **Next**  Can one straight line pass through all three earnings averages?  

The line through the two group means is \(8+2X\).

At 12 years the individual gaps are \(-4\) and \(4\).

Calculate both gaps at 14 years. Compare the centers and the spreads.

**Solution**

The gaps are \(-6\) and \(6\). Both groups average zero around the line, even though the gaps are larger at 14 years.

### 07. What makes a straight line restrictive?

> **Previous**  Larger individual gaps can still average to zero within a group.  
> **Next**  What should we check in the district data before fitting a line?  

Now add a third schooling group. Workers with 16 years of schooling earn 43 on average.

The line fitted through the first two group means predicts \(8+2(16)=40\).

Compare the changes per year from 12 to 14 and from 14 to 16.

**Solution**

The first change is 2 per year and the second is 3.5. One straight line cannot equal all three population means. A linear approximation can still summarize them.

### 08. Inspect variables before running the model

> **Previous**  A straight line requires the same change in mean earnings per year.  
> **Next**  Could we estimate a slope if all districts had the same staffing ratio?  

Check the data, then use a saved do-file to reproduce the estimates.

Before fitting the model, inspect what each column records. summarize reports the number of nonmissing observations, the mean, the standard deviation, and the smallest and largest values. The mean is the arithmetic average. The standard deviation describes how far values typically spread around that mean, in the variable's own units. It describes differences across districts, not uncertainty about a regression coefficient.

Check that score is a score in points, str is students per teacher and el is a percentage rather than a fraction. Then run the first regression. regress names the outcome first and the regressors afterward. This lesson focuses on the coefficients. Uncertainty options and the other regression columns will receive a systematic introduction in Meeting 05.

Check observation counts, units, ranges and missing values.

Enter the outcome first and the regressors after it.

### 09. How much information is in a single value of X?

> **Previous**  Counts, units and ranges tell us what values enter the regression.  
> **Next**  How do we use the staffing slope to predict a change in scores?  

Imagine recording only districts with exactly 20 pupils per teacher.

One line is \(700-2X\). Another is \(720-3X\).

Evaluate both at 20. Which line do the data favor?

**Solution**

Both predict 660 throughout this sample. There is no variation in staffing to separate an intercept from a slope.

### 10. A slope is a change with units

> **Previous**  With only one observed ratio, many slopes can give the same prediction.  
> **Next**  How can we make the intercept meaningful for a school board?  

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

### 11. When is the intercept useful?

> **Previous**  Multiply the slope by the new ratio minus the old one.  
> **Next**  Why does a lower staffing ratio raise the score on this line?  

For a new example, use the fitted line \(710-2.5X\) for ratios between 16 and 24 students per teacher.

Evaluate the prediction at \(X=20\) and rewrite the line using \(X-20\).

Which intercept would help a school board read the result?

**Solution**

The same line is \(660-2.5(X-20)\). Its intercept is the prediction at 20. The original intercept describes a ratio far outside the observed range.

### 12. Which change has a positive sign?

> **Previous**  Measuring the ratio relative to 20 makes the intercept the fit at 20.  
> **Next**  How does tilting the line change the fit across districts?  

Keep the example slope of \(-2.5\). Reduce the ratio from 22 students per teacher to 20.

Write the change as final value minus initial value.

Compute the difference by multiplying, then check it using both predictions.

**Solution**

The change is \(-2\). The fitted gain is \((-2.5)(-2)=5\) points. Predictions rise from 655 to 660.

### 13. Choose a line by its errors

> **Previous**  A negative slope times a negative change gives a positive fitted gain.  
> **Next**  Why square the gaps when comparing two lines?  

Ordinary least squares (OLS) minimizes a loss, the sum of squared residuals labeled SSR in the graph.

Tilt the line. Which slope fits the districts best? The graph reports S S R, the sum of squared residuals. For each district, subtract the fitted score from the observed score. Square the difference and add the squares across all districts.

A residual of four contributes sixteen. Minus two contributes four. Both misses count. For each slope, the line through the sample averages gives the smallest sum. Ordinary least squares chooses the slope that makes this sum as small as possible.

### 14. Why square the vertical gaps?

> **Previous**  Least squares chooses the line with the smallest sum of squared residuals.  
> **Next**  How can we read a district’s residual from the graph?  

Two candidate lines give residuals of \((3,-3)\) and \((1,-1)\) at the same two observations.

Adding the signed gaps gives zero in either case.

Which line has the smaller sum of squares? How much does one large gap matter?

**Solution**

The sums are 18 and 2. Tripling a gap multiplies its squared contribution by nine. A single large miss can therefore influence the fit.

### 15. Follow one residual

> **Previous**  Squaring prevents positive and negative gaps from canceling.  
> **Next**  How far should we shift a line up or down for a given slope?  

For one district, compare the observed score with the score on the line.

Choose one district with the graph control. Its dot is the observed score. To find its fitted score, move vertically to the line while keeping the same ratio on the horizontal axis. The distance from the fitted score to the observed score is the residual introduced in our equation.

Predict its sign before revealing the segment. A dot above the line has a positive residual because the observed score is higher than the fit. A dot below the line has a negative residual. For example, an observed score of 670 and a fitted score of 665 give a residual of +5 points. Its squared contribution to the OLS loss is 25 squared score points. These numbers illustrate the calculation. The plotted district uses its actual data.

Now choose another district and repeat the steps. The same rule applies to every dot, and OLS adds all the squared contributions. This connects the graph to the formula \(e_i\)=\(Y_i\)−\(\widehat Y_i\). It also shows why a residual is a prediction difference for one observation, rather than the effect of changing staffing. We can now ask how all the observations combine to determine the slope.

### 16. How can we improve a candidate intercept?

> **Previous**  A dot above the line has a positive residual and one below has a negative one.  
> **Next**  Which observations pull a fitted slope down?  

Call the current vertical gaps \(e_i\) and their average \(\bar e\). Move every prediction up by \(a\).

The new gap is \(e_i-a\). Expand its square.

Sum over the \(n\) observations and compare with the old loss.

**Solution**

The change is \(na^2-2na\bar e=n(a-\bar e)^2-n\bar e^2\). The best move is \(a=\bar e\). The new gaps sum to zero.

### 17. Calculate the OLS slope from the data

> **Previous**  Shifting the line by the average residual makes the residuals sum to zero.  
> **Next**  What remains to minimize once we choose the intercept?  

Read \(\sum_i\) as “add over all districts”. A bar denotes a sample average.

Start with the numerator. Subtract the average ratio from each district's ratio and the average score from its score. A bar denotes a sample average. Multiply the two deviations to get a cross-product, then add those products. A ratio above average paired with a score below average contributes a negative product.

The denominator adds the squared ratio deviations. Divide the numerator by this denominator to obtain the slope. Negative products dominating the numerator give a downward slope.

Now get the intercept. Subtract the slope times the average ratio from the average score. This puts the line through the two sample averages. Finally check the available variation. Without variation in the ratio the denominator is zero, and the data cannot determine a separate slope.

The same formula applies to a binary regressor, a variable coded zero or one. In a simple regression with an intercept and both groups present, the fitted slope equals the observed average outcome in group one minus the observed average in group zero. The study design determines whether that gap measures a causal effect. Why do these formulas work? Start with the sum of squared residuals and see how each choice changes it.

\(b_1=\dfrac{\sum_i(X_i-\overline X)(Y_i-\overline Y)}{\sum_i(X_i-\overline X)^2}\)

\(b_0=\overline Y-b_1\overline X\)

Without regressor variation, the slope cannot be separately estimated.

For binary \(X\in\{0,1\}\), with an intercept and both groups present, \(b_1=\overline Y_{X=1}-\overline Y_{X=0}\).

### 18. What is left after choosing the intercept?

> **Previous**  Districts above one mean and below the other contribute negative products.  
> **Next**  Which two checks must the best line satisfy?  

For a candidate slope \(b\), choose the intercept \(\bar Y-b\bar X\).

Let \(x_i=X_i-\bar X\) and \(y_i=Y_i-\bar Y\).

Subtract the fitted value from \(Y_i\). Which part still depends on \(b\)?

**Solution**

The gap is \(y_i-bx_i\). The loss is \(\sum_i y_i^2-2b\sum_i x_i y_i+b^2\sum_i x_i^2\). Only the last two terms affect the best slope.

### 19. The normal equations explain the slope formula

> **Previous**  Subtracting the means lets us write the loss in terms of the slope alone.  
> **Next**  How can we show that just one slope minimizes the loss?  

The normal equations give two checks on the best line. Each derivative measures how loss changes as one coefficient moves.

Let S be the sum of squared residuals. A derivative measures how this loss changes as one coefficient moves slightly, holding the other fixed. At the minimum each derivative is zero.

Differentiating with respect to the intercept gives a zero sum of residuals. Differentiating with respect to the slope gives a zero sum of X times the residual. The first condition implies the line passes through the sample means.

Substitute that intercept into each residual. We get centered Y minus the slope times centered X. Because the residuals sum to zero, we can subtract the mean of X from every X in the second condition.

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

### 20. Where is the bottom of the squared loss?

> **Previous**  The residuals and their products with the input each sum to zero.  
> **Next**  How do we fit a line to three pairs of numbers by hand?  

Write \(A=\sum_i x_i^2>0\) and \(B=\sum_i x_i y_i\) for the centered values.

The part depending on the slope is \(Ab^2-2Bb\).

Complete the square by adding and subtracting \(B^2/A\).

**Solution**

We get \(A(b-B/A)^2-B^2/A\). The squared part is smallest at \(b=B/A\). Positive variation in \(X\) makes the minimum unique.

### 21. Fit a line through three observations

> **Previous**  When the inputs vary, completing the square gives a unique best slope.  
> **Next**  Can the best line miss every observed point?  

Try a small example before returning to district data. Use the pairs \((1,2)\), \((2,3)\) and \((3,5)\). Their means are \(2\) and \(10/3\).

Centered inputs are \((-1,0,1)\). Centered outcomes are \((-4/3,-1/3,5/3)\).

Add the gap products. Then square and sum the centered inputs.

Input | 1 | 2 | 3
--- | --- | --- | ---
Outcome | 2 | 3 | 5
Input gap | −1 | 0 | 1
Gap product | ? | ? | ?

**Solution**

Input | 1 | 2 | 3
--- | --- | --- | ---
Outcome | 2 | 3 | 5
Input gap | −1 | 0 | 1
Gap product | 4/3 | 0 | 5/3

The products sum to \(4/3+0+5/3=3\). Squared input gaps sum to 2. The slope is \(3/2\) and the intercept is \(10/3-(3/2)2=1/3\).

### 22. Can a line miss all three points and still fit best?

> **Previous**  For these three pairs the slope is 1.5 and the intercept is one third.  
> **Next**  Would tilting this line reduce its squared loss?  

Use the three pairs and the fitted rule \(\widehat Y=1/3+1.5X\).

Take the three observations from our smaller example.

The fitted line misses the middle outcome by one third, predicting too much.

Each outside point sits one sixth above the line, so the three signed errors cancel even though none is zero.

The fitted values are \(11/6\), \(10/3\) and \(29/6\).

At \(X=2\) the signed gap is \(3-10/3=-1/3\).

Across all rows, \(1/6-1/3+1/6=0\).

### 23. Could a small tilt improve this line?

> **Previous**  The middle miss offsets the two outer misses in the residual sum.  
> **Next**  How do we fit a line to three districts and check the residuals?  

Check the other condition using gaps \((1/6,-1/3,1/6)\).

Multiply each gap by its original input, then add.

What happens to squared loss if we add \(hX\) to the predictions?

**Solution**

\(1/6-2/3+3/6=0\). The cross term vanishes, so loss rises by \(h^2(1^2+2^2+3^2)=14h^2\) for any nonzero tilt with the intercept fixed.

### 24. A small calculation you can finish

> **Previous**  With the intercept fixed, any tilt increases the loss for these three points.  
> **Next**  How can the two outer districts simplify the slope calculation?  

Use three constructed districts to see the formula work.

Use the three constructed districts in the question. Their staffing ratios are 18, 20 and 22, and their scores are 680, 670 and 650. Work through the slope before opening the explanation.

Find the two sample averages. Subtract each average from its observations, multiply the paired deviations and add. Divide by the sum of squared staffing deviations. Then use the mean point to get the intercept.

Pause here to finish the calculation. When you are ready, check the three points. The staffing mean is twenty. Measure each score from the average score. The paired products add to minus sixty. Divide by eight to get a slope of minus seven and a half.

Plug each ratio into your line and subtract the fitted score from the observed score. Check that the residuals sum to zero, allowing for rounding. A zero residual sum checks the least-squares calculation. It cannot check whether staffing is related to the unobserved population error.

**Practice:** Find the slope, intercept, fitted scores and residuals for X=(18,20,22) and Y=(680,670,650).

**Explanation:** \(\bar X=20\), \(\bar Y=666\tfrac23\). The centered cross-products sum to \(-60\), the squared deviations of X to \(8\). Hence \(b_1=-60/8=-7.5\). \(b_0=816\tfrac23\). Fitted scores are 681⅔, 666⅔ and 651⅔. Residuals are −1⅔, +3⅓ and −1⅔. They sum to zero.

### 25. Repeat the calculation in score points

> **Previous**  The three staffing ratios and scores give a downward slope.  
> **Next**  Can errors show a pattern even when their covariance with the input is zero?  

Check the same three districts without rounding. Ratios are \((18,20,22)\) and scores are \((680,670,650)\).

The input gaps are \((-2,0,2)\). The score mean is \(2000/3\).

Using opposite input gaps, simplify the numerator before rounding.

Pupils per teacher | 18 | 20 | 22
--- | --- | --- | ---
Score | 680 | 670 | 650
Squared input gap | ? | ? | ?

**Solution**

Pupils per teacher | 18 | 20 | 22
--- | --- | --- | ---
Score | 680 | 670 | 650
Squared input gap | 4 | 0 | 4

The numerator is \(2(650-680)=-60\). The denominator is 8. The slope is \(-7.5\) and the line passes through \((20,2000/3)\).

### 26. Zero conditional mean is stronger than zero covariance

> **Previous**  The middle ratio equals the mean, so its product contributes zero.  
> **Next**  What would we predict for the error at the middle input?  

An average restriction need not hold at every regressor value.

Variance measures spread. It is the average squared distance from a variable's mean. Covariance measures average co-movement. Subtract the two variables' means, multiply their deviations, and take the population average. Correlation divides this covariance by the two standard deviations when both are positive and finite. Its scale runs from minus one to one.

Suppose the population error has mean zero at every X. At a fixed X, multiplying that average error by X still gives zero. Averaging X times that conditional mean gives zero overall. The error also has mean zero overall, so the covariance between X and u is zero.

The converse need not hold. In the example, X is minus one, zero or one, each equally likely. The error is one third at both ends and minus two thirds in the middle. The products at the two ends cancel and the middle contributes zero. The covariance is zero even though the average error changes with X. Exogeneity names a stated restriction on the relationship between a regressor and the population error. Check the restriction your argument actually needs.

\(\operatorname{Cov}(X,u)=E[(X-EX)(u-Eu)]\).

\(E[u\mid X]=0\Rightarrow E[Xu]=E[XE(u\mid X)]=0\).

Counterexample: \(P(X=-1)=P(X=0)=P(X=1)=1/3\), \(u=X^2-2/3\).

### 27. Does a zero covariance settle the question?

> **Previous**  Positive and negative products can cancel even when the errors follow a curve.  
> **Next**  How much of the variation in district scores does the line explain?  

Let \(X\) be equally likely to be \(-1,0,1\). Set \(u=X^2-2/3\).

List the three values of \(u\) and then the three products \(Xu\).

Average the products. Now predict \(u\) if you know \(X=0\).

Input | −1 | 0 | 1
--- | --- | --- | ---
Error | ? | ? | ?
Product | ? | ? | ?

**Solution**

Input | −1 | 0 | 1
--- | --- | --- | ---
Error | 1/3 | −2/3 | 1/3
Product | −1/3 | 0 | 1/3

The errors are \((1/3,-2/3,1/3)\) and the products average zero. Since \(E[X]=0\), covariance is zero. Yet \(E[u\mid X=0]=-2/3\).

### 28. With an intercept, fitted and residual variation add up

> **Previous**  The error at zero is negative even though the overall covariance is zero.  
> **Next**  Why do the cross terms vanish when we add the squared gaps?  

Return to the three districts with ratios of 18, 20 and 22. Compare the gaps from their mean score with the gaps from the fitted line.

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

### 29. Which term disappears when we square the gaps?

> **Previous**  With an intercept, explained and residual variation add to total variation.  
> **Next**  How much variation does the fit explain for outcomes of 2, 3 and 5?  

Write \(Y_i-\bar Y=(\widehat Y_i-\bar Y)+\widehat u_i\).

Squaring gives a cross term. Sum it and substitute \(\widehat Y_i=a+bX_i\).

Use both fitted residual conditions. Where did the intercept matter?

**Solution**

The cross term is \(2(a-\bar Y)\sum_i\widehat u_i+2b\sum_i X_i\widehat u_i=0\). Free choice of the intercept gave the first zero.

### 30. Rebuild the three-point fit measure

> **Previous**  Both residual conditions are needed to make the cross terms add to zero.  
> **Next**  What changes when we force the line through the origin?  

Now switch back to inputs \((1,2,3)\), outcomes \((2,3,5)\) and residuals \((1/6,-1/3,1/6)\).

Total variation is \((16+1+25)/9=14/3\).

Find residual variation and the share explained. Keep the fractions.

**Solution**

Residual variation is \((1+4+1)/36=1/6\). Explained variation is \(9/2\). Thus \(R^2=1-(1/6)/(14/3)=27/28\).

### 31. What if we force the line through zero?

> **Previous**  For these three points, the residual share is one part in 28.  
> **Next**  How does changing units affect the slope and predictions?  

Use the same three pairs. Set the intercept to zero before fitting.

Minimizing \(\sum_i(Y_i-bX_i)^2\) now gives \(b=\sum_i X_iY_i/\sum_i X_i^2\).

Compute the slope. Do the residuals still add to zero?

**Solution**

The slope is \(23/14\). The sum of residuals is \(10-6(23/14)=1/7\). The familiar centered decomposition is no longer guaranteed.

### 32. Rescaling a variable changes coefficients and preserves fitted values

> **Previous**  Without an intercept, the residuals can have a nonzero sum.  
> **Next**  How can different slopes describe the same change in study time?  

Units belong to the coefficient, not to the fit.

Suppose staffing X is recorded in students per teacher, and define X star as c times X for a nonzero constant c. Replacing X with X star in the same regression divides its coefficient by c. Multiplying that coefficient by X star recovers the same contribution to every fitted score. For example, doubling the recorded staffing numbers halves their fitted slope.

If the outcome is multiplied by a positive scale factor a, its intercept, slopes, fitted values and residuals all scale by a. These are changes of measurement, not new economic evidence. Removing the intercept is different: it forces the fitted line through zero when X is zero. That imposes a restriction, and the centered fit decomposition need not hold. We will revisit uncertainty under rescaling after developing sampling uncertainty.

\(X^\star=cX\Rightarrow b_1^\star=b_1/c\), \(c\ne0\).

\(Y^\star=aY\Rightarrow b_0^\star=ab_0,\ b_1^\star=ab_1\), \(a>0\).

Rescaling preserves fitted values in the original units. Removing the intercept changes the model.

### 33. Does a larger coefficient mean a larger effect?

> **Previous**  Changing units preserves predictions once we convert them back.  
> **Next**  Where does Stata report the slope for all 420 districts?  

A fitted test score rises by 2 points per study hour. Let \(M\) denote minutes and \(H\) hours.

Substitute \(H=M/60\) in \(\widehat Y=10+2H\).

Now measure time in blocks of ten hours. Compare a two-hour increase.

**Solution**

The slopes are \(2/60\) per minute and 20 per block. Both give a gain of four points for two hours. Units determine the number on the slope.

### 34. Read a genuine Stata result

> **Previous**  Hours and minutes give different slopes but the same two-hour gain.  
> **Next**  How can we check the average fitted score in Stata?  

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

### 35. What should the fitted line predict at the mean?

> **Previous**  The staffing coefficient gives score points per additional student per teacher.  
> **Next**  How can Stata turn the staffing slope into a two-student comparison?  

After the district regression in Stata, run these commands to save fitted scores and compare the two averages on the estimation sample.

predict double fitted if e(sample), xb

summarize score fitted if e(sample)

Which residual condition predicts the result before you run the command?

**Solution**

Mean observed minus mean fitted is the mean residual, which is zero up to rounding. Using different samples would break this check.

### 36. Calculate the policy-sized fitted difference

> **Previous**  With an intercept, average fitted and observed scores match in the same sample.  
> **Next**  What does hiring two teachers change in a district with 440 students?  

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

### 37. Can this line price a particular hiring plan?

> **Previous**  The fitted gain of 4.56 points describes a comparison across districts.  
> **Next**  How do we turn a change in log price into a percentage change?  

A district with 440 pupils adds two teachers to its current staff of 20.

Compute the ratio before and after hiring. Use the estimated slope of \(-2.279808\) score points per additional student per teacher.

Separate the fitted change from the policy effect a mayor might promise.

**Solution**

The ratio falls from 22 to 20. The fitted score rises by \((-2)(-2.279808)=4.559616\) points. Unmeasured district differences could still explain part of the relationship.

### 38. Logs provide a second measurement scale for a simple regression

> **Previous**  Adding two teachers to a staff of 20 lowers the ratio from 22 to 20.  
> **Next**  What does a log increase of 0.10 mean for a rent of 1,000?  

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

**Practice:** Return to the staffing example for a units check. What happens to the slope if we divide the ratio by ten? Use the appendix or practice 02.2 to check your prediction.

### 39. How large is a log change in currency?

> **Previous**  Exponentiating a log difference gives a price ratio.  
> **Next**  What change would exactly reverse a rent increase?  

A rent of 1,000 rises by \(0.10\) in natural log units.

First calculate the ratio \(\exp(0.10)\). Then multiply by the initial rent.

Compare the exact answer with the shortcut of adding ten percent.

**Solution**

The new rent is about 1,105.17. The shortcut gives 1,100. The gap grows as the log change gets larger.

### 40. Can the same percentage undo the increase?

> **Previous**  A log increase of 0.10 raises rent by slightly more than 10 percent.  
> **Next**  Should we model earnings in dollars or in logs?  

A rent rises by 20 percent and then falls by 20 percent.

Compare the factors \(1.2\) and \(0.8\). The second change uses a different base.

What log change would exactly undo the increase?

**Solution**

The final rent is \(0.96\) times the original. The required log change is \(-\log(1.2)\), which multiplies rent by \(1/1.2\).

### 41. Which regression would answer the client’s question?

> **Previous**  Opposite log changes cancel even though opposite percentages generally do not.  
> **Week 3**  What if we compare districts with the same income and language mix?  

One client wants a change in currency per extra year of school. Another wants a proportional change in earnings.

Sketch one model in levels and one with log earnings. Assume earnings are positive.

If a log slope is \(0.08\), what exactly changes by about 8 percent?

**Solution**

With earnings \(Y\) and years of school \(X\), use \(\widehat Y=a+bX\) for dollars and \(\widehat{\log Y}=c+dX\) for proportional changes. If \(d=0.08\), the exponentiated fit rises by \(100[\exp(0.08)-1]\approx8.33\%\) per year. A claim about mean earnings in dollars needs an additional assumption about the errors.

## Appendix

Further examples, practice and technical derivations for study after class.

### 42. Check the normal equations and fit decomposition

> **In class**  A log slope describes a proportional change after we exponentiate the fit.  
> **Next**  What can the residual checks tell us about the district regression?  

After fitting the line, check the residuals and the share of variation explained. What can those checks establish?

Estimate score on str with an intercept using schools.csv. Verify that the residual sum and staffing-residual cross-product are approximately zero, reconstruct SST and SSR, and recover R squared. Explain why these numerical identities do not establish exogeneity.

State the assumptions and units alongside the calculation.

**Practice:** Estimate score on str with an intercept using schools.csv. Verify that the residual sum and staffing-residual cross-product are approximately zero, reconstruct SST and SSR, and recover R squared. Explain why these numerical identities do not establish exogeneity.

Before refitting with staffing in tens of students per teacher, predict what changes. Verify the slope, fitted scores and fit measure.

### 43. Check the normal equations and fit decomposition: explanation

> **Previous**  We can check the fit by comparing squared gaps on the same districts.  
> **Week 3**  What if we compare districts with the same income and language mix?  

Dividing the staffing ratio by 10 makes the slope −22.79808 points per ten additional students per teacher. Fitted scores and R squared stay the same.

After fitting score on staffing with an intercept, check the sum of fitted residuals and the sum of staffing times the residual. Both are close to zero at machine precision. They follow from the way the line was fitted.

Next use each district to compute a squared deviation of score from its average and a squared residual from the line. Add each set separately. Divide the sum of squared residuals by the total sum of squares. Subtract that fraction from one to get R squared, about 0.0512. Use the same districts for both sums. These calculations verify the fit. Whether staffing is related to the unobserved population error calls for a separate argument about the districts.

With an intercept, the residuals and the products of staffing with those residuals each sum to zero up to rounding. The total sum of squares is about 152,109.59. The residual sum of squares is about 144,315.48, giving R squared of 0.05124. These checks verify the fit. An assumption about teacher assignment requires separate evidence.

## Worked example · How many score points?

**Class slide 36**  Keep the units from the staffing regression. Use a rounded slope to work out a new policy change.

In this new example, a fitted line predicts a district’s score from its students per teacher. Its slope is −2 score points per additional student per teacher.

What does moving from 22 to 20 predict?

The ratio falls by two students per teacher. Multiply that change by the negative slope, and the fitted score rises by four points.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&slide=15&v=ec6251a7b087&study=17ed69d9b213#example)

**Next**  What does hiring two teachers change in a district with 440 students?
