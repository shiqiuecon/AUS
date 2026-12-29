# 08. Heteroskedasticity and imperfect data

Match a variance correction, a different estimator or a data audit to the problem.

## Full class

### 01. Which regression problem needs which response?

> **Week 7**  A regression can get two group averages right even if individual misses are larger in one group.  
> **Next**  What does the widening fan of errors tell us?  

Suppose most errors in large districts are about 2 points and in small districts about 10. Could both groups still be right on average? What would you check first?

Imagine two groups of districts. Both groups have average errors of zero, but one has many more large misses in either direction. This difference in error variance is called heteroskedasticity. It can make the usual standard errors misleading even when the regression gets the average right.

We first derive robust covariance, then use variance diagnostics and an explicit weighting model. We next consider measurement error, missing observations and influential cases. Those problems can change the coefficient or the population represented. Naming the source of the problem is what makes the choice of method useful.

Unequal error variance changes how we calculate uncertainty. Weighting needs its own justification.

Measurement error and sample selection can change what the estimated slope measures.

### 02. Unequal error spread is heteroskedasticity

> **Previous**  We need to distinguish errors in the mean from differences in spread.  
> **Next**  Can the arrows in a causal graph tell us how large the errors are?  

Suppose small and large districts both have average errors of zero. If the small districts have much larger misses, the error variance differs across groups. This is heteroskedasticity.

Heteroskedasticity means that the conditional error variance differs across observations. For example, districts with similar observed staffing can still have different degrees of score variation depending on their size or background. The constant-variance alternative is homoskedasticity.

Look at the errors around zero. At first, every group has the same spread. Now let the points fan out to the right. The orange guides show how the range widens, even though the errors still average zero at every input.

Unequal variance does not by itself invalidate the OLS coefficient under exogeneity. It changes the conventional variance calculation and the classical efficiency comparison. This is why we need to separate an assumption about the average error from an assumption about its spread. An inference correction cannot repair an incorrect conditional mean or an endogenous policy variable.

\(E(u_i\mid X_i)=0\) concerns the mean

\(\operatorname{Var}(u_i\mid X_i)\) concerns spread A constant conditional variance is called homoskedasticity.

### 03. A DAG does not encode the size of the noise

> **Previous**  The errors can average zero at every input while their spread changes.  
> **Next**  How can two groups save the same amount on average but differ in risk?  

Let \(\varepsilon\) be a shock with conditional mean zero and conditional variance one at each \(X\). Set \(u=\sigma(X)\varepsilon\). The positive scale \(\sigma(X)\) changes the spread without moving the mean.

An innovation is a new unpredictable disturbance. Let epsilon be independent of X, with mean zero and variance one. In this model, the outcome equals an intercept plus a staffing slope times X, plus sigma of X times epsilon. Sigma of X is a positive scale factor that can change with staffing.

The regression error u is the scaled innovation, so its conditional mean is zero while its conditional variance is sigma of X squared. Unequal spread can therefore coexist with a valid conditional-mean comparison. The DAG shows X and the independent innovation entering the outcome. The equation, rather than the arrow pattern alone, specifies how the noise scale changes.

Compare this with a diagram containing an unmeasured common cause of X and the outcome. That second story threatens identification. Robust SEs address an uncertainty calculation in the first story. They do not make the second story disappear. This distinction is why a causal graph and an error-variance assumption have different jobs.

\(Y=a+bX+\sigma(X)\varepsilon\)

\(E(u\mid X)=0,\quad\operatorname{Var}(u\mid X)=\sigma(X)^2\)

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=3&v=9f05888e8466). Trace the paths and explain why each one is open or blocked.

### 04. Can two groups have one regression line?

> **Previous**  The equation specifies how the spread changes with the input.  
> **Next**  If two districts have equally noisy scores, can one matter more for the slope?  

At the same income, households in group A save 90 or 110 with equal probability. Those in group B save 70 or 130, also with equal probability.

Compute each conditional mean and variance.

What would a graph of the signed gaps show that a mean line misses?

**Solution**

Both means are 100. Variances are 100 and 900. The second group has a wider vertical spread around the same line.

### 05. Which noisy district matters more for the slope?

> **Previous**  Both groups average 100 in savings, but one has nine times the variance.  
> **Next**  How can we estimate a slope’s uncertainty when error variances differ?  

Keep the inputs fixed. Two independent district errors each have a standard deviation of 3 score points. Their weights in the staffing slope are 0.1 and 0.2.

Suppose a district scores three points above the population line. How much does that error move the staffing slope? It depends on the weight we found in Week Four. A three point error moves the slope by three tenths with the first weight, and six tenths with the second. For variance we square the weight and multiply by the error variance. If both districts have the same spread, the second contributes four times as much. What if the first district has twice the standard deviation?

An error of +3 moves the slope by \(0.1(3)=0.3\) for the first district and \(0.2(3)=0.6\) for the second.

Because 3 is one standard deviation, squaring each effect gives its variance contribution. The two contributions are \(0.09\) and \(0.36\). Keep all the other districts unchanged.

**Practice:** Suppose the first district’s error standard deviation doubles to 6. Which of these two districts now contributes more variance?

**Explanation:** They tie. The first contribution is now \((0.1\times6)^2=0.36\). Both the weight and the error spread matter.

### 06. Robust covariance replaces a constant-variance calculation

> **Previous**  A district’s contribution to slope variance depends on its squared weight and error variance.  
> **Next**  Which observations contribute most to the variance of a simple slope?  

Keep the fitted line. In Week 4 the staffing gap \(rX_i\) determined the slope weight \(w_i=rX_i/\sum_j rX_j^2\). Now give each district its own conditional error variance \(\sigma_i^2\).

The district with the most variable scores need not contribute the most uncertainty to our staffing slope. What else matters? Recall the staffing gaps from Week Four.

Square each district’s slope weight and multiply by its own error variance. Add these contributions. This works when errors across districts are uncorrelated given the inputs.

We cannot observe the error variances. Use squared fitted residuals to estimate the weighted sum. One squared residual is a noisy clue about a single district. It is the whole sum we rely on in a large independent sample with suitable moments. This is the basic robust estimate, called H C zero.

Stata uses a version called H C one. It adjusts the variance estimate for the number of coefficients fitted. Take the square root to get the robust standard error. Have we changed any of the predictions?

For errors uncorrelated across districts given all inputs \(\mathcal X\), \(\operatorname{Var}(\widehat\beta_1\mid\mathcal X)=\sum_i w_i^2\sigma_i^2\).

HC means heteroskedasticity consistent. The basic estimate, HC0, uses the fitted residuals \(e_i\) to estimate the sum by \(\sum_i w_i^2 e_i^2\).

Stata’s usual robust option uses HC1, multiplying this variance estimate by \(n/(n-p)\). Count all \(p\) fitted coefficients, including the intercept.

**Practice:** If a district has a staffing gap of zero, what does its squared residual contribute directly to HC0?

**Explanation:** Zero. Its slope weight is zero, even if its squared residual is large.

### 07. Which observations carry the uncertainty?

> **Previous**  A robust calculation uses each row’s squared residual and slope weight.  
> **Next**  How do four fitted residuals enter the robust variance calculation?  

With a constant and one regressor, set \(x_i=X_i-\bar X\) and \(S=\sum x_i^2\). Assume conditionally uncorrelated errors with variance \(\sigma_i^2\).

The slope error is \(\sum_i(x_i/S)u_i\).

Compute its variance by squaring each weight. Which observations matter most?

**Solution**

The variance is \(\sum_i x_i^2\sigma_i^2/S^2\). A large error variance matters especially where the regressor lies far from its mean.

### 08. Use a residual in place of an unknown error

> **Previous**  A noisy outcome matters more when its input lies far from the mean.  
> **Next**  Can a different standard error change a test of the same slope?  

A simple robust estimate substitutes squared fitted residuals for the variances. Consider centered inputs \((-2,-1,1,2)\) and residuals \((1,-2,2,-1)\).

The squared inputs add to 10. Multiply each squared input by its squared residual.

Find the uncorrected robust variance estimate. Is one squared residual a precise estimate for one district?

Centered input | −2 | −1 | 1 | 2
--- | --- | --- | --- | ---
Residual | 1 | −2 | 2 | −1
Product of squares | ? | ? | ? | ?

**Solution**

Centered input | −2 | −1 | 1 | 2
--- | --- | --- | --- | ---
Residual | 1 | −2 | 2 | −1
Product of squares | 4 | 4 | 4 | 4

The four products are each 4. The estimate is \(16/100=0.16\). The large-sample justification concerns the weighted sum. Four rows illustrate the arithmetic only.

### 09. How can the decision change without refitting?

> **Previous**  The squared inputs and squared residuals give a variance estimate of 0.16.  
> **Next**  How can we test two restrictions together when error variances differ?  

The slope is 0.6. The conventional standard error is 0.25 and the robust one is 0.40.

In a large independent sample, test a zero slope at 5% against a two-sided alternative. Divide the estimate by each standard error.

Compare each with 1.96. What assumption should guide the choice?

**Solution**

The statistics are 2.4 and 1.5. If conditional spread can vary, use a valid robust procedure. Decide from the sampling and variance model before reading significance.

### 10. How do we test two restrictions robustly?

> **Previous**  A different standard error can change which values a test rejects.  
> **Next**  How could we test for a curved wage profile using the restricted fit?  

A Wald test measures how far the unrestricted estimates are from the null, accounting for uncertainty. Suppose two zero restrictions give robust t statistics 2 and 1.5.

Assume a valid large-sample normal approximation under the joint null and zero estimated covariance. Then square and add the two statistics and use a chi-squared reference with two degrees of freedom.

Compare the sum with the 5% cutoff of 5.991 for two restrictions. Why does the covariance assumption matter?

**Solution**

The statistic is \(4+2.25=6.25\). Reject at five percent under the stated conditions. With nonzero covariance use the joint test after robust estimation.

### 11. Can we test a missing slope using only the restricted model?

> **Previous**  We can add squared test statistics here because estimated covariance is zero.  
> **Next**  How do two residuals per worker give us a test for curvature?  

In a wage regression, test whether experience squared adds information beyond schooling and experience. Independent workers may have different error variances.

The restricted model leaves out the square. Call its fitted residual \(e_i\).

Which part of experience squared gives genuinely new variation?

**Solution**

Regress experience squared on the same constant, schooling and experience. Save the residual \(r_i\). This removes the variation in the proposed term that the existing regressors already explain.

### 12. Build a robust LM test one product at a time

> **Previous**  First remove what the other inputs explain about squared experience.  
> **Next**  How strong is the evidence for a bend in the wage profile?  

Let \(e_i\) be the restricted wage residual. Let \(r_i\) be the residual from regressing squared experience on a constant, schooling and experience.

Form \(g_i=r_i e_i\). Its population counterpart has mean zero under the null. For independent draws, a correct null mean, finite product variance and enough variation, divide \(\sum_i g_i\) by \(\sqrt{\sum_i g_i^2}\) and square the ratio.

Why use the individual squared products instead of one common error variance?

**Solution**

They allow each row to contribute according to its own spread and residualized input. Squaring the standardized sum gives \(LM=(\sum_i g_i)^2/\sum_i g_i^2\). For one restriction its large-sample null reference is chi-squared with one degree of freedom.

### 13. Test the missing term with unequal error variances

> **Previous**  The test compares the sum of residual products with their combined variation.  
> **Next**  What do squared residuals reveal about the spread of district scores?  

In a constructed sample of 400 workers, \(\sum_i g_i=30\) and \(\sum_i g_i^2=200\).

Compute \(LM=(\sum_i g_i)^2/\sum_i g_i^2\). Compare it with 3.841, the 5% cutoff for one restriction.

Does the squared statistic alone reveal the direction of curvature? What extra information does the signed sum provide?

**Solution**

\(LM=30^2/200=4.5\), so reject at 5%. Squaring loses the sign. The fitted coefficient on squared experience is \(\sum_i g_i/\sum_i r_i^2\). Its numerator is positive and its denominator is positive, so the fitted curve bends upward.

### 14. Look for a variance pattern before choosing a remedy

> **Previous**  The squared statistic measures evidence against zero and loses the sign.  
> **Next**  How could a straight line fitted to a curve mislead us about error variance?  

Return to the school districts. A squared residual measures the size of a miss but loses its sign.

The population error is not observed. After fitting the staffing equation, we can examine residuals, the observed scores minus their fitted predictions. Squaring a residual records its size without canceling positive and negative errors. The plot shows these squared residuals against language composition in the actual district data.

The gold points average squared residuals within five ranges of language share. A changing pattern motivates a variance question, but it does not prove the proposed mean equation is correct. An omitted nonlinear mean can also create a residual pattern. Check the economic specification, then use a formal diagnostic to state precisely which variance restriction is being examined.

Residual: observed outcome minus fitted outcome.

Squared residual: \(\widehat u_i^2\).

Gold: average squared residual within each of five language-share ranges.

**Practice:** A gold value is high. Does this mean scores in that range are usually above their predictions?

**Explanation:** No. Both large positive and large negative gaps contribute. Inspect signed residuals to find the direction.

### 15. Could a curved mean resemble a variance problem?

> **Previous**  Grouping squared residuals by language share can reveal a pattern in spread.  
> **Next**  How could we detect unequal spread if two groups have the same average residual?  

Fit a straight line to a U-shaped relationship. Suppose residuals are generally positive at both ends and negative in the middle.

Group nearby input values and inspect the average signed residual before looking at squared residuals.

Why might a plot of squared residuals alone mislead us?

**Solution**

Systematic errors in the mean also enlarge squared residuals. Check the mean pattern first, then revisit spread around the revised mean.

### 16. Look for spread in squared residuals

> **Previous**  Signed residuals can reveal a missed curve before we examine their squares.  
> **Next**  Can staffing and language share predict the size of squared residuals?  

How could we detect unequal spread if two groups have the same average residual?

At one staffing level, two residuals are minus one and plus one. At another, they are minus four and plus four. Both pairs average zero. How could you detect the difference in spread? Square each residual. Now the averages are one and sixteen. This is why a regression of squared residuals can help us look for changing variance.

The residuals are \(-1,1\) in group A and \(-4,4\) in group B. Both means are zero.

Squared residuals measure the size of a miss without letting opposite signs cancel.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=16&v=9f05888e8466).

**Practice:** What are the group means of the squared residuals?

**Explanation:** They are 1 and 16. Squaring each residual before averaging differs from squaring the mean. Check the mean model before attributing a pattern to the variance.

### 17. Breusch–Pagan turns the variance question into a test

> **Previous**  Differences in average squared residuals can reveal a pattern in error variance.  
> **Next**  How do we turn the auxiliary regression fit into a variance test?  

Use the Week 6 idea of a supporting regression. Breusch–Pagan (BP) tests whether inputs predict squared misses. The iid option allows nonnormal errors. A finite fourth moment means \(E(u^4)<\infty\).

The null of constant variance says that errors have the same conditional variance across staffing ratios and language shares. Fit the mean equation and save its residuals. Square them and regress the squares on both inputs with an intercept.

With the option shown here, multiply the supporting regression's R squared by the sample size. Why do we need assumptions beyond equal variance? We are studying squared errors. Their variance involves the fourth power of the original errors.

One sufficient set of conditions is independent sampling, a correct mean, and no redundant columns. Under the null assume the same error distribution across input values, with a finite fourth moment and variation in the squared error. Normality is unnecessary.

Compare the result with a chi squared distribution. Two tested slopes give two degrees of freedom. The statistic of twenty nine point five is strong evidence against constant variance.

\(H_0:\operatorname{Var}(u_i\mid X_i)=\sigma^2\), where \(X_i\) lists the included regressors.

Regress \(\widehat u_i^2\) on an intercept, staffing and language share.

With the iid option, compare \(nR^2_{\mathrm{aux}}\) with \(\chi^2_2\). The two tested slopes give two degrees of freedom.

For the usual chi-square reference assume independent sampling, a correct mean and full-rank auxiliary columns. Under the null a common error distribution with finite fourth moment and positive variance of squared errors suffices. Normality is unnecessary.

```text
. estat hettest str el, iid

Breusch–Pagan/Cook–Weisberg test for heteroskedasticity 
Assumption: i.i.d. error terms
Variables: str el

H0: Constant variance

    chi2(2) =  29.50
Prob > chi2 = 0.0000
```

### 18. Turn a variance pattern into a test

> **Previous**  The district test gives strong evidence against constant error variance.  
> **Next**  How does the White test check a wider range of variance patterns?  

In a separate example, regress squared residuals on a constant, income and district size. Assume the same conditions as in the district test.

Suppose \(n=300\) and the auxiliary \(R^2=0.024\). Multiply the sample size by that fit measure as in the preceding test.

Compute the test statistic. How many slopes do we test if neither input repeats information in the other or the constant?

**Solution**

The statistic is \(300(0.024)=7.2\). With two independent slopes the five percent cutoff is 5.991. The test detects a variance pattern but does not supply the correct weights.

### 19. White allows a broader variance pattern

> **Previous**  Multiplying 0.024 by 300 gives a statistic of 7.2 for two restrictions.  
> **Next**  How many distinct terms do we get with two continuous inputs?  

Return to staffing and language share. Use the same sampling and error assumptions as for the Breusch–Pagan test. Check that the five slopes can be estimated together.

The White test uses the original regressors, their squares and their pairwise products to look for a broader pattern in squared residuals. With staffing and language share, this adds staffing squared, language share squared and their product. There are five auxiliary slopes to test jointly. Their units differ, but the joint null is that every slope is zero.

The actual White statistic is 42.46, again with a p-value below 0.001. The first White-test block is our target. Stata also prints a separate decomposition involving other error properties. More flexible diagnostics use more degrees of freedom and can have difficulty detecting a real variance pattern in small samples. A failure to reject would not establish equal variance, and a rejection need not reveal the correct variance formula. An appropriate uncertainty procedure can be specified in advance rather than switched on only after a significant diagnostic.

Auxiliary columns: staffing, language share, their squares and their product.

White statistic: \(nR^2_{\mathrm{aux}}\), compared with \(\chi^2_5\).

Distinguish a variance diagnostic from a test of the causal comparison.

**Practice:** Use variance.csv and regress score str el with an intercept. Why do BP and White have different degrees of freedom here?

**Explanation:** BP uses two auxiliary slopes. White adds two squares and one product, giving five.

```text
. estat imtest, white

White's test
H0: Homoskedasticity
Ha: Unrestricted heteroskedasticity

    chi2(5) =  42.46
Prob > chi2 = 0.0000
```

### 20. Which columns belong in the White test?

> **Previous**  The White test adds squares and products to the original inputs.  
> **Next**  What changes when one of the inputs takes only zero and one?  

The original model has two continuous inputs \(X\) and \(Z\) plus an intercept.

Build the auxiliary regression using levels, squares and their product.

How many independent slopes are tested if none of these columns repeats a linear combination of the others or the constant?

**Solution**

Use \(X,Z,X^2,Z^2,XZ\). There are five restrictions if none of these columns is an exact linear combination of the others and the intercept.

### 21. What changes if one input is an indicator?

> **Previous**  The two inputs, their squares and their product can give five slopes.  
> **Next**  What can we conclude if the variance test falls below its cutoff?  

Replace \(Z\) with an indicator taking only zero and one. Keep the constant and the continuous input.

Evaluate \(Z^2\) at both possible values.

Count the remaining slopes if both groups have enough distinct values of \(X\).

**Solution**

Because \(Z^2=Z\), we keep \(X,Z,X^2,XZ\). With four independent slopes the reference uses four degrees of freedom.

### 22. How broad should the diagnostic be?

> **Previous**  Squaring an indicator repeats it, reducing the number of distinct terms.  
> **Next**  When should a larger district receive more weight in the fitted line?  

For the four-slope check take \(n=200\) and \(R^2=0.045\).

Compare the statistic with the five percent cutoff of 9.488.

Does this result justify assuming every district has the same error variance?

**Solution**

The statistic is 9, below 9.488. We did not detect this pattern. A test can have low power, meaning a low chance of detecting a real departure. Other forms of unequal variance remain possible.

### 23. Weighted least squares changes how the line is fitted

> **Previous**  A test can miss a pattern, especially in a small sample.  
> **Next**  How much weight should a less precise survey receive?  

Robust standard errors left our line fixed. Now change the fit itself. If a district average has error variance proportional to inverse enrollment \(1/n_i\), which districts should receive more weight? STR is staffing and EL is the English learner percentage.

With robust OLS we keep the fitted line and revise its uncertainty. Weighted least squares, or WLS, changes the line itself. Think of two districts with the same residual. If one receives twice the weight, its squared residual counts twice as much. Give each district a positive weight. Multiply its squared residual by that weight before adding the loss. Districts with larger weights contribute more to the fitting objective.

If error variances are known up to a common scale, inverse-variance weights can improve precision under a correct mean model and independent errors. A district average might have a variance proportional to one over enrollment if pupil errors are independent with the same variance. That suggests weighting by enrollment. Pupils in a district can also share shocks, so explain why the model is plausible before using those weights.

To see the weighted calculation as ordinary least squares, multiply each row by the square root of its weight. Transform the outcome, every regressor and the column of ones. Keeping a new, unweighted intercept would change the model you fit.

WLS minimizes \(\sum_i w_i(y_i-a-b_1STR_i-b_2EL_i)^2\).

Candidate model: \(\operatorname{Var}(u_i\mid X_i,n_i)=\sigma^2/n_i\Rightarrow w_i=n_i\).

Multiply \(y_i\), every regressor and the constant by \(\sqrt{n_i}\).

### 24. How much weight should the noisier estimate get?

> **Previous**  Weights rise with enrollment if variance is proportional to its inverse.  
> **Next**  How much precision do we gain by weighting the two survey estimates?  

Two independent surveys estimate the same district mean without bias. Originally both have standard deviation 2.

Two equally reliable district surveys receive equal weight.

Now suppose the second estimate has twice the standard deviation of the first.

Its variance is four times as large, so inverse variance weighting gives it only a quarter as much weight.

With equal precision each receives half the total weight.

Raise the second standard deviation to 4. Its variance rises from 4 to 16.

The weight ratio is \((1/16)/(1/4)=1/4\). Normalized weights are 0.8 and 0.2.

### 25. What does the weighted mean predict?

> **Previous**  Doubling the standard deviation cuts the relative weight to one quarter.  
> **Next**  How can we apply weights to every part of a regression equation?  

The survey estimates are 70 and 90 with variances 4 and 16. Use weights 0.8 and 0.2.

Compare the weighted average with the ordinary average.

Use independence to compare the variances of the two averages. What makes this a fair comparison of precision?

Weights | First | Second | Mean | Variance
--- | --- | --- | --- | ---
Equal | 0.5 | 0.5 | ? | ?
Inverse variance | 0.8 | 0.2 | ? | ?

**Solution**

Weights | First | Second | Mean | Variance
--- | --- | --- | --- | ---
Equal | 0.5 | 0.5 | 80 | 5
Inverse variance | 0.8 | 0.2 | 74 | 3.2

The means are 74 and 80. The variances are \(0.8^2(4)+0.2^2(16)=3.2\) and \((4+16)/4=5\). Both surveys must target the same quantity without bias.

### 26. How do the weights change a regression row?

> **Previous**  For this common target, weighting reduces variance from 5 to 3.2.  
> **Next**  Does weighting by enrollment improve the district estimate in practice?  

Apply the same weighting idea to a regression. Suppose \(Y_i=a+bX_i+u_i\), with error standard deviation proportional to a known \(s_i>0\).

Divide the equation by \(s_i\). The transformed outcome is \(Y_i/s_i\).

What are the two transformed regressors? Why is a fresh column of ones usually wrong?

**Solution**

They are \(1/s_i\) and \(X_i/s_i\). Least squares on those columns with no extra constant minimizes \(\sum_i (Y_i-a-bX_i)^2/s_i^2\).

### 27. Read a weighted fit without assuming it must be better

> **Previous**  Dividing a row by its error scale also transforms the constant.  
> **Next**  What if students in the same district share a shock?  

The Stata option [aw=enrol] uses enrollment as an analytic weight. Compare the staffing estimate and its robust standard error with the ordinary fit on the same districts.

In the actual school data, enrollment weighting changes the staffing slope from -1.101 to -1.326. The corresponding heteroskedasticity-robust standard errors are 0.433 and 0.661. The weighted estimate is not automatically more precise. The proposed inverse-enrollment variance model can be a poor description of district-level errors.

The enrollment-weighted fit gives larger districts more influence. If the conditional mean is misspecified, it can also change the approximation target. The same weighted coefficient is reproduced by the transformed regression in the do-file. That verifies the calculation, not the variance model or a causal staffing effect. Explain why the weights suit the question, use a justified uncertainty calculation, and report sensitivity to weighting.

OLS and WLS use the same 420 districts.

The transformed regression reproduces the weighted coefficient.

Weighting does not remove an omitted common cause.

**Practice:** Use enrol in variance.csv. Which column is easy to forget when transforming the weighted model?

**Explanation:** Multiply the constant column by the square root of enrollment as well.

```text
. regress score str el [aw=enrol], vce(robust)

------------------------------------------------------------------------------
             |               Robust
       score | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
         str |   -1.32611   .6605944    -2.01   0.045     -2.62462   -.0276004
          el |  -.6390283   .0408085   -15.66   0.000    -.7192442   -.5588124
       _cons |   693.1913   13.26319    52.26   0.000     667.1203    719.2624
------------------------------------------------------------------------------
```

### 28. When should a larger district receive more weight?

> **Previous**  Here the weighted staffing slope has a larger robust standard error.  
> **Next**  How can we account for both unequal variances and related errors?  

Assume independent errors across students within a district, each with mean zero and variance 100. The district error is their average.

Compare the variances for 25 and 100 pupils.

What happens to the weight ratio if every pupil also shares a district shock with variance 4 independent of pupil errors?

**Solution**

Without the shock variances are 4 and 1. With the shock they are 8 and 5. The larger district’s relative weight falls from 4 to \(8/5\).

### 29. Generalized least squares includes variance and dependence

> **Previous**  A shared shock limits the precision gain from a larger enrollment.  
> **Next**  How could we estimate weights when the error variances are unknown?  

Generalized least squares (GLS) can model both unequal spread across districts and shared shocks, for example a regional disruption affecting several district scores.

Variance describes each error's spread. Covariance describes how two errors move together. Generalized least squares, or GLS, uses an assumed structure for both to transform the regression into an equation with equal-variance errors and zero covariance between different errors. Weighted least squares is the special case with unequal variances but no cross-observation error covariance.

Feasible GLS first estimates the variance or dependence structure and then performs the transformation. Its precision advantage depends on a credible mean equation, exogeneity and a sufficiently accurate error model. Estimating that structure adds uncertainty. For independent districts with uncertain variance patterns, robust OLS is a defensible starting point. For dated errors that move together, a model of that dependence may motivate another transformation. We return to that time-series case later. None of these transformations supplies a missing causal identification argument.

GLS: transform using the assumed error variances and covariances.

Feasible GLS: estimate that error structure before transforming.

Choose separately: mean specification, estimator and uncertainty calculation.

**Practice:** Would weighting remove an omitted cause related to staffing and scores?

**Explanation:** No. Justify the causal comparison separately from the error-variance model.

### 30. What if the variance is unknown?

> **Previous**  Generalized least squares allows for unequal spread and shared shocks.  
> **Next**  What changes when we ask Stata for robust district standard errors?  

Start with an ordinary fit. Use residuals to model expected squared errors as a positive function of observed inputs.

Predict a variance for each row, then weight by its reciprocal. This is feasible weighted least squares.

Which comparisons should appear in the report if the variance model is uncertain?

**Solution**

Show ordinary and weighted estimates on the same observations with suitable robust uncertainty. Inspect sensitivity to very large weights. Efficiency gains depend on the variance model and the mean specification.

### 31. Compare conventional and robust output

> **Previous**  A model of squared residuals can supply weights that need sensitivity checks.  
> **Next**  What should guide our choice of standard error?  

Go back to the same unweighted sample of 420 districts. The conventional staffing standard error was 0.380. Before reading the robust table, predict which numbers must stay fixed.

The conventional staffing standard error is 0.380. The heteroskedasticity robust standard error is 0.433. Both commands fit the same line to the same 420 districts, which is why their coefficients agree.

To ask whether staffing and language share both have zero slopes, run test str el after the robust fit. This is a joint Wald test: it measures how far the estimated slopes are from their proposed values, accounting for their estimated variances and how they move together. Stata uses the covariance from the fit when computing its test. The earlier loss-of-fit F formula uses a common error variance, so it does not give this robust test. This slope question is also different from the variance question in Breusch–Pagan.

After the robust fit, use test str el for the joint null of two zero slopes.

Use the covariance from the fitted model for joint inference.

**Practice:** How did the staffing standard error change from 0.380? What happened to the fitted slope?

**Explanation:** It rose to about 0.433. On the same districts the OLS slope is unchanged.

```text
. regress score str el, vce(robust)

------------------------------------------------------------------------------
             |               Robust
       score | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
         str |  -1.101296   .4328472    -2.54   0.011     -1.95213   -.2504616
          el |  -.6497768   .0310318   -20.94   0.000     -.710775   -.5887786
       _cons |   686.0322   8.728224    78.60   0.000     668.8754     703.189
------------------------------------------------------------------------------
```

### 32. Do not choose an SE by the resulting significance

> **Previous**  The slope stays fixed as its standard error rises from 0.38 to 0.43.  
> **Next**  What would you expect to change after adding Stata’s robust option?  

Choose uncertainty measures from the sampling design. Then use the training graph to check whether changing a standard error could remove the path through motivation.

A robust SE can be larger or smaller than its conventional counterpart. Choosing the smaller one to obtain a preferred conclusion would reverse the reasoning needed for credible inference. First ask how observations were obtained and how their errors might be related.

District-level independent sampling suggests one set of methods. Repeated observations on districts or common state-level shocks suggest others. Record the chosen method and its justification in the analysis plan. Then interpret the resulting uncertainty, including an inconvenient or inconclusive result. Statistical uncertainty is part of the evidence, not a nuisance to eliminate by selecting a formula.

Here X is training, Y is earnings, C is prior education and U is unmeasured motivation. Changing the covariance formula leaves the common-cause arrows unchanged. Conditioning on prior education can close its route, but unmeasured motivation still connects training and earnings. Use the DAG to discuss identification and the SE calculation to discuss uncertainty under the stated comparison. A preferred p-value cannot substitute for either argument.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=32&v=9f05888e8466). Try an available control and trace which routes open or close.

### 33. Robust does what?

> **Previous**  The way we sample observations and how their errors are related both matter.  
> **Next**  Which problems can a robust standard error address?  

The vce(robust) option estimates coefficient uncertainty allowing unequal error variance.

After changing regress y x to regress y x, vce(robust), which point estimate changes? Does this solve omitted-variable bias?

Keep the regression equation and sample fixed. Separate the fitted coefficient from the covariance calculation used for its uncertainty.

**Practice:** After changing regress y x to regress y x, vce(robust), which point estimate changes? Does this solve omitted-variable bias?

### 34. Robust does what?: explanation

> **Previous**  The exercise keeps the observations and the regression equation fixed.  
> **Next**  What happens when independent reporting noise enters the input?  

Serial dependence means observations or errors on different dates are statistically related.

On the same sample the OLS coefficient does not change. The estimated covariance matrix changes, so SEs, intervals and tests can change. Heteroskedasticity-robust inference does not remove omitted-variable bias or automatically allow serial dependence.

On the same sample the OLS coefficient does not change. The estimated covariance matrix changes, so SEs, intervals and tests can change. Heteroskedasticity-robust inference does not remove omitted-variable bias or automatically allow serial dependence.

### 35. Measurement error creates a different source of inconsistency

> **Previous**  Robust standard errors allow unequal variances but leave slope bias in place.  
> **Next**  Why does the same reporting error appear on both sides of the equation?  

The true input \(X\) predicts \(Y=a+\beta X+u\) with \(E[u\mid X]=0\). We see \(W\), which adds mean-zero noise \(M\) independent of both \(X\) and \(u\). What happens to the slope?

Let X be the true input and W the measured input. The measurement adds a noise term M, so W equals X plus M. Suppose the outcome error u has mean zero at each true X, and M has mean zero and is independent of both X and u.

In the outcome equation, replace true X by measured W minus M. The new error contains minus beta times M. The measured input W also contains M. They now share a term, so the zero conditional-mean argument for the true input does not carry over to the measured one.

In this simple one-regressor model, the limiting slope is beta multiplied by the reliability ratio. The numerator is the variance of true X. The denominator adds the variance of the noise. If those two variances are equal, the slope moves halfway toward zero. This is attenuation. When errors in measurement are related to X or to the outcome error, the bias can go in a different direction.

Start with a slope of two. The true input is equally likely to be minus one or plus one. Add independent noise with the same two possibilities. Watch each point split horizontally. The input variance doubles, so the slope falls to one.

\(W=X+M,\quad Y=a+\beta W+(u-\beta M)\)

\(\operatorname{plim}\widehat b_W=\beta\dfrac{\operatorname{Var}(X)}{\operatorname{Var}(X)+\operatorname{Var}(M)}\) If input and noise have equal positive variance, the slope approaches half the true slope.

### 36. Why does a reporting error enter twice?

> **Previous**  Here equal signal and noise variances halve the limiting slope.  
> **Next**  Does the separate simulation show the expected drop in the slope?  

True income \(X\) is recorded as \(W=X+v\). The outcome equation is \(Y=a+bX+u\).

Substitute \(X=W-v\). Identify the new error term.

Assume \(v\) is independent of both \(X\) and \(u\), and \(X\) is uncorrelated with \(u\). Is the new error uncorrelated with \(W\)?

**Solution**

The new error is \(u-bv\). Its covariance with \(W\) is \(-b\operatorname{Var}(v)\), nonzero when the slope and noise variance are nonzero. The recorded input and new error share the reporting noise.

### 37. Check attenuation in a separate generated comparison

> **Previous**  A recorded input can share noise with the new regression error.  
> **Next**  Where would a positive slope settle if staffing contained random noise?  

The reliability ratio is true input variance divided by recorded variance. Here it is \(2/(2+2)=1/2\). The simulation uses a true slope of 1, while the animation uses 2.

The measurement-error example generates an outcome whose direct X slope is one, with no omitted ability effect in that outcome equation. The observed noisy regressor adds independent variance-two noise to a true regressor with variance two. The predicted reliability ratio is one half.

The actual Stata estimate is 0.518, close to the predicted limit of 0.5 in this generated sample. We keep this example separate from the omitted-ability equation so the explanation is not mixing two problems. More observations reduce sampling variation but do not remove the measurement-noise contribution in the denominator.

```text
. regress clean_y noisy_x, vce(robust)

------------------------------------------------------------------------------
             |               Robust
     clean_y | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
     noisy_x |   .5177554   .0112879    45.87   0.000     .4956249    .5398859
       _cons |   1.045476   .0221565    47.19   0.000     1.002037    1.088915
------------------------------------------------------------------------------
```

### 38. Measurement error

> **Previous**  The simulated slope is near 0.52, close to the predicted limit of 0.5.  
> **Next**  How does the share of true input variance determine the limiting slope?  

Let \(X\) be true staffing and \(W\) its recorded value. Assume independent observations and finite positive variances for true staffing and measurement noise.

Suppose our recorded input equals the true input plus measurement noise. The noise has mean zero, positive variance and is independent of both the true input and the outcome error. Assume the true input varies and is uncorrelated with the outcome error. If its slope is positive, where will the estimated slope settle as the sample grows?

Use the separate measurement-error experiment and its independence assumptions. Do not carry the omitted-factor experiment into this calculation.

**Practice:** Let \(W=X+M\), where true staffing \(X\) varies and mean-zero noise \(M\) has positive variance and is independent of both \(X\) and the error \(u\). Assume \(E[u\mid X]=0\). With a positive slope, where does simple OLS on recorded staffing settle?

### 39. Measurement error: explanation

> **Previous**  The staffing exercise adds independent noise to a varying true input.  
> **Next**  What if the extra noise affects the outcome instead of the input?  

Independent measurement noise can pull a simple regression slope toward zero.

Let X be true staffing and M the independent measurement noise. Recorded staffing W includes that noise. The new error includes the same noise multiplied by minus beta. Their covariance is therefore minus beta times the noise variance. With a positive slope and noise that varies, the simple regression slope settles between zero and the true slope. More observations cannot remove this attenuation.

Recorded staffing \(W=X+M\)

\(\operatorname{Cov}(W,u-\beta M)=-\beta\operatorname{Var}(M)\)

\(\operatorname{plim}\widehat b_W=\beta\dfrac{\operatorname{Var}(X)}{\operatorname{Var}(X)+\operatorname{Var}(M)}\)

### 40. Outcome noise has another role

> **Previous**  In this example the estimated slope settles between zero and the true slope.  
> **Next**  Can we still learn about staffing when some districts omit their records?  

Mean-zero independent outcome error need not attenuate the slope.

If the outcome is measured with an additional error unrelated to the regressors, that error enters the regression disturbance. Under the required mean assumptions, the coefficient can remain unbiased or consistent, while uncertainty increases. This differs from adding classical noise to a regressor.

The direction of measurement matters. Ask which variable is affected, whether the error is related to true values or other variables, and whether recording depends on the outcome. A generic statement that 'measurement error biases everything downward' would lose these distinctions. The data-collection process determines which model is plausible.

If the outcome is measured with an additional error unrelated to the regressors, that error enters the regression disturbance.

The direction of measurement matters.

If a score is recorded 5 points too high or too low with equal chances independently of staffing and the original error, its conditional mean is preserved but its conditional variance rises by 25.

### 41. Missing observations can change the population represented

> **Previous**  Noise in the outcome can reduce precision while preserving the slope.  
> **Next**  What can a survey of higher-income households tell us about saving?  

In Week 1, sampling only students present on test day left some students out. Now the unit is a district. Suppose a complete record is available based only on staffing.

Suppose a study observes staffing and scores only for districts that submit complete records. S marks whether the record is observed. In this first diagram, the selection arrow starts at the included staffing input X. Districts at some staffing ratios might be more likely to report complete records. The unobserved error U is independent of X in this proposed model.

Trace a path from X to U after selecting observed records. The selection rule uses X alone, so conditioning on S does not open a route between them in this graph. With a correct conditional mean and enough variation in the observed inputs, the conditional slope can still be valid.

The sample can still contain a different mix of districts. Record who was lost and how the range of inputs changed. If the question concerns all districts, explain how your observed comparisons represent the ones that are missing. Keep track of what determines who responds. Would our argument still work if the outcome itself affected the decision to reply?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=41&v=9f05888e8466). Try an available control and trace which routes open or close.

[Practice Q08.8](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=8&q=08.8)

**Practice:** Draw the selection diagram on paper. If a low score affects who replies, which arrow would you add? Predict what restricting the sample to replies could do.

**Explanation:** Add an arrow from score to reporting. Selecting replies can then change the mix of unobserved learning needs at a given staffing level.

### 42. What if only higher incomes are surveyed?

> **Previous**  Reporting based only on staffing can preserve a correctly specified slope.  
> **Next**  What changes if a record appears only because of its outcome?  

Suppose saving is \(Y=2+0.2X+u\), where \(X\) is income in thousands and \(E[u\mid X]=0\).

A survey invites only households with \(X>30\). All invited households reply.

Can the slope still be estimated? What would we hesitate to report?

**Solution**

With remaining income variation and a correctly specified common line, selection on income leaves the conditional error mean at zero in the observed range. Low-income behavior remains unobserved.

### 43. A missing-data assumption should be stated in context

> **Previous**  An income cutoff can preserve a common slope but narrow the observed range.  
> **Next**  Why would low-income households need unusually high saving shocks to reply?  

Let \(X\) be the input and \(U\) the outcome shock. Both influence \(Y\). A record appears when \(S=1\). Here \(Y\) affects \(S\). Select observed cases and follow the path from \(X\) to \(U\).

In this diagram, recording depends on the outcome. Look at the path from input X to error U. Both arrows point into Y, so Y is a collider on that path. S, the indicator that a record is observed, is a consequence of Y.

Select observed cases. Conditioning on S can open the path through Y, even though you did not put Y itself on the right-hand side of the regression. Among the recorded cases, the input may now predict part of the error. That threatens the zero conditional-mean condition.

Think back to selection based only on the input. Here the outcome matters too. Which records are missing, and what could explain their absence? That distinction matters when you use the sample to draw conclusions about all eligible units.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=43&v=9f05888e8466). Try an available control and trace which routes open or close.

### 44. What if only large savers reply?

> **Previous**  Selecting by outcome can connect an input to a previously independent error.  
> **Next**  What must hold for a regression on complete records to keep its slope?  

Return to household saving, \(Y=2+0.2X+u\), with income \(X\) in thousands. Invite all households. Now only those with \(Y>10\) respond.

At income 30 a response requires \(u>2\). At income 50 it requires \(u>-2\).

Why can the average error among respondents differ between incomes of 30 and 50?

Income | 30 | 50
--- | --- | ---
Fitted saving | ? | ?
Error must exceed | ? | ?

**Solution**

Income | 30 | 50
--- | --- | ---
Fitted saving | 8 | 12
Error must exceed | 2 | −2

Respondents need \(u>2\) at income 30 but only \(u>-2\) at income 50. This can make the mean error vary with income among respondents and distort the fitted slope.

### 45. Selection on observed inputs needs a conditional-mean argument

> **Previous**  A savings cutoff can change the average error at each income.  
> **Next**  Which path could open when we keep records based on the outcome?  

Let \(X\) be income, \(u\) an unexpected part of saving and \(S=1\) a reply to the survey. At a given income, do households with unusually high savings reply more often?

Suppose high income households reply more often. Does that alone bias our estimate of the saving slope? Use the conditional mean argument from Week Three.

Compare households at the same income. We need the unexpected part of saving to average zero among those who reply.

Suppose it averages zero before selection. If the chance of replying depends only on income, it still averages zero within each income group that responds. If unusually large savers reply more often even at the same income, that argument breaks down.

Even in the first case, respondents can have a very different income mix. Check the range before using their slope elsewhere.

A missing input raises another problem. Think of our school regression. Entering zero for missing income and adding an indicator keeps rows in the file. It still leaves differences in true income that might move with staffing and scores.

For the same linear mean among respondents, we need \(E[u\mid X,S=1]=0\) at the incomes represented.

One sufficient case is \(E[u\mid X]=0\) with \(P(S=1\mid X,u)=P(S=1\mid X)\). At fixed income, response carries no further information about the error.

Respondents can still have a different income mix. Check which income ranges have replies before extrapolating.

A missing input is a separate issue. Replacing missing income with zero and adding a missing-value indicator can leave other slopes biased.

**Practice:** What if no household below a particular income ever replies?

**Explanation:** The survey contains no direct evidence about the relationship there. Extending a fitted line below the cutoff requires a new assumption.

### 46. DAG practice: selection on an outcome descendant

> **Previous**  Among observed cases the mean error should still be zero at each input value.  
> **Next**  How can filtering records make an input predict the error?  

Draw the arrows into sample inclusion. Which people are missing when we analyze only selected records?

Suppose X and the outcome disturbance U are independent before selection, both affect Y, and a record is observed depending on Y. Why can restricting attention to observed records create an X–U association? Compare this with selection depending only on included X.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=46&v=9f05888e8466). Try an available control and trace which routes open or close.

**Practice:** Suppose X and the outcome disturbance U are independent before selection, both affect Y, and a record is observed depending on Y. Why can restricting attention to observed records create an X–U association? Compare this with selection depending only on included X.

### 47. DAG practice: selection on an outcome descendant: explanation

> **Previous**  The diagram makes the outcome a cause of whether we see the record.  
> **Next**  When can weights recover the mix of rural and urban households?  

Conditioning on sample inclusion can connect a regressor to an outcome disturbance.

Both X and the error U affect the outcome Y. Their arrows meet at Y, so Y is a collider. The outcome affects whether a record is observed. That makes the observation indicator S a descendant of the collider. When we keep only observed cases, we condition on S. This can open the path between X and the error, even if they were independent before selection.

If selection instead depends only on included X and carries no extra information about U conditional on X, this particular path is not opened. The conditional slope may remain valid under a correct model and adequate support, although precision and the represented population can change. The selection mechanism, rather than missingness alone, determines the concern.

Y is a collider on \(X\rightarrow Y\leftarrow U\). The observation indicator S is its descendant. Conditioning on \(S=1\) can open the collider path, so the selected sample can violate the disturbance mean assumption even when the original sample satisfied it. If selection instead depends only on included X and carries no extra information about U conditional on X, this particular path is not opened. The conditional slope may remain valid under a correct model and adequate support, although precision and the represented population can change. The selection mechanism, rather than missingness alone, determines the concern.

### 48. Can weighting repair missing replies?

> **Previous**  Selecting on a consequence of the outcome can open a path through it.  
> **Next**  How can we tell whether one unusual district changes the fitted line?  

Suppose rural and urban households are equally numerous. Response probabilities are one quarter and one half, respectively.

Assume known response probabilities and representative replies within each location. Here weights adjust for missing replies. Earlier they addressed unequal variances.

How many households should each response represent? What if response also depends on hidden saving shocks?

**Solution**

Weight a rural response by 4 and an urban response by 2. These weights correct location composition. They cannot recover unmeasured selection within location without additional assumptions.

### 49. Leverage and influence are different

> **Previous**  Response weights need respondents to represent others within their group.  
> **Next**  Which of two unusual workers would change the wage slope more?  

Even if every district responds, one unusual district can matter. Move the last point and watch what happens to the slope.

An observation has high leverage when its regressor values are unusual relative to the rest of the sample. Think of a district with a staffing ratio far beyond the others. If it lies close to the line implied by the main group, it may have high leverage without greatly changing the fitted slope. A large residual instead means that its outcome lies far from the fitted prediction.

Influence asks how much the fitted result changes when that observation is omitted or perturbed. A distant-X observation that also lies far above the main pattern can rotate the fitted line substantially. Check its coding, measurement and relevance to the target population, then conduct a sensitivity analysis: compare the estimates after a specified change, such as refitting with and without the case. An influential observation is a reason to investigate the evidence, not an automatic reason to delete a valid case.

Leverage: unusual regressor values.

Large residual: unusual outcome given the fitted predictors.

Influence: material change in the fitted result when the case changes.

[Practice Q08.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=8&q=08.2)

**Practice:** Investigate the most influential district. What evidence could justify correcting it?

**Explanation:** Verify the source and units. Correct a documented recording mistake. For a genuine district, explain its relevance and compare the estimate with and without it.

### 50. Which point can pull the line?

> **Previous**  An unusual input gives the district leverage, but its outcome matters too.  
> **Next**  Why could two identical residuals differ in how surprising they are?  

A worker with ordinary schooling earns far more than predicted. A second has unusually long schooling and earnings close to the fitted line.

The first has a large residual. The second has unusual inputs and therefore potentially high leverage.

Which deletion would change the slope more? Can we tell from these descriptions?

**Solution**

We need both the residual size and the leverage. Refit without each observation and compare the actual coefficient changes. Check source records before excluding either worker.

### 51. Why scale a residual by its leverage?

> **Previous**  Refitting without each worker reveals how much each one changes the slope.  
> **Next**  How can we summarize the change in fitted values after deleting one row?  

Leverage \(h_i\) measures how strongly a row’s own outcome affects its fitted value. With uncorrelated errors of equal variance \(\sigma^2\) given the inputs, the residual standard deviation is \(\sigma\sqrt{1-h_i}\).

Two residuals equal 3, the fitted error scale is 2 and leverages are 0.10 and 0.75.

Divide each residual by its estimated standard deviation.

**Solution**

The scaled residuals are about 1.58 and 3. The high-leverage observation can pull its fitted value closer to itself, so the same raw miss is more surprising there.

### 52. How far did the fitted values move?

> **Previous**  At high leverage the same raw miss can look more unusual.  
> **Next**  How would you investigate a district with unusually high income?  

Cook’s distance measures the overall change in fitted values after removing one observation. Let \(p\) count fitted coefficients and \(r_i\) be the scaled residual.

Use \(D_i=(r_i^2/p)h_i/(1-h_i)\) with \(p=3\). The two scaled residuals are about 1.58 and 3. Their leverages are 0.10 and 0.75.

Compare the two observations from the preceding calculation.

**Solution**

The distances are about 0.093 and 9. Inspect the second observation carefully. A large distance alone cannot tell us if the record is wrong.

### 53. Influence

> **Previous**  Cook’s distance combines a scaled residual with the observation’s leverage.  
> **Next**  How should leverage and influence shape the decision to keep a district?  

Would a district far from the other income values matter if it lay exactly on the fitted line?

A high-income district sits far from the remaining x values. Must it be deleted?

Distinguish an unusual X value from a case that materially changes the fitted line. Describe an investigation before deciding whether to exclude it.

**Practice:** A high-income district sits far from the remaining x values. Must it be deleted?

### 54. Influence: explanation

> **Previous**  The district stands apart from its neighbors on the income scale.  
> **Next**  How would you distinguish unequal spread, noisy staffing and missing records?  

Leverage measures the opportunity to move the line. Influence depends on the observed outcome too.

No. A distant x value can have high leverage. Influence also depends on its residual and its effect on the fit. Verify the observation, explain substantive relevance and show defensible sensitivity analysis. Delete a confirmed error for a documented reason, not because it changes significance.

No. A distant x value can have high leverage. Influence also depends on its residual and its effect on the fit. Verify the observation, explain substantive relevance and show defensible sensitivity analysis. Delete a confirmed error for a documented reason, not because it changes significance.

### 55. Choose the covariance and estimator for the stated problem

> **Previous**  Check the record and report how much the estimate changes without it.  
> **Next**  When would payroll data or a follow-up survey improve the comparison?  

Decide whether each problem affects uncertainty, the fitted coefficients or the comparison itself.

For each case, name what changes and justify it.
• Unequal district error variances under zero conditional mean
• Measurement error in staffing
• Selection related to an unobserved cause of scores
Does a small robust p-value establish a valid causal comparison?

**Practice:** For each case, name what changes and justify it.
• Unequal district error variances under zero conditional mean
• Measurement error in staffing
• Selection related to an unobserved cause of scores
Does a small robust p-value establish a valid causal comparison? How could payroll records or a follow-up survey help?

### 56. Choose the covariance and estimator for the stated problem: explanation

> **Previous**  The three cases call for a decision about which assumption failed.  
> **Next**  How could we tell whether one extreme income drives the result?  

Match each correction to the assumption that failed.

If only the spread varies across independent districts, robust standard errors can help. If staffing is measured poorly, compare the records with payroll data in a representative validation sample. If some districts never respond, try following them up. Weighting by observed characteristics needs respondents who represent missing districts within those groups and a positive chance of response. A different standard error cannot supply that evidence.

For unequal spread across independent districts, retain OLS with robust inference under a correct mean.

Check staffing against payroll records in a representative sample.

Follow up nonrespondents. Weighting requires comparability within observed groups and positive response probabilities. A small robust p-value addresses a hypothesis about the fitted comparison. It cannot rule out a common cause of hiring and scores.

### 57. Sensitivity analysis answers a stated question

> **Previous**  Better records can address problems a new standard error cannot fix.  
> **Next**  What should we verify before interpreting a policy estimate?  

Change one defensible feature and explain the comparison.

Sensitivity analysis examines how conclusions change under plausible alternative choices, such as a sample restriction, transformation or influential observation. It is most informative when the choice is linked to a substantive concern, rather than selected after seeing which result is convenient.

For example, compare a fitted income relationship with and without one verified extreme-income record and show the range supported by each sample. Report why the record is unusual and whether excluding it changes the target population. The exercise can reveal fragility without declaring either model automatically correct.

Sensitivity analysis examines how conclusions change under plausible alternative choices, such as a sample restriction, transformation or influential observation.

For example, compare a fitted income relationship with and without one verified extreme-income record and show the range supported by each sample.

### 58. The data audit belongs before the policy sentence

> **Previous**  A sensitivity check changes one defensible choice and tracks the result.  
> **Next**  How would you check the simulations and identify an influential district?  

Units, ranges and recording rules affect interpretation.

Check how variables were measured, whether their ranges are possible and whether units changed over time or across sources. A thousand-dollar income variable interpreted as dollars creates a thousand-fold coefficient mistake even if the regression runs successfully.

Record sample restrictions and verify identifiers before merging data. A repeated identifier may represent genuine repeated observations or accidental duplicates. The appropriate response depends on the unit of observation. These checks are practical parts of applied econometrics because they determine which statistical and economic comparisons the software is actually computing.

Check how variables were measured, whether their ranges are possible and whether units changed over time or across sources.

Record sample restrictions and verify identifiers before merging data.

A file labels every value as monthly earnings. One row is 12 times a typical value. Which source document would distinguish annual pay from a genuine high monthly salary?

### 59. Separate simulation truth from estimated evidence

> **Previous**  A unit mismatch or incorrect record match can change the comparison.  
> **Next**  How do the sample estimates compare with known limits and a refitted slope?  

Revisit the Week 6 simulations before checking the districts. Number the school records in their original order before sorting.

Run the sixth lab file. Start with the simulated sample of four thousand observations. What is the true coefficient in the first experiment? Where does the short regression slope settle as the sample grows? Compare the two estimates with their respective targets. Then explain the separate experiment with measurement error.

Then use the actual schools.csv data. Fit score on staffing, language share and income. Identify the largest Cook distance and compare the staffing slope with and without that district. Cook distance summarizes how much omitting a case changes the fitted regression. Report this as sensitivity, not an instruction to delete it. Write and run your own commands, then save the code, execution log and an explanation in your own words. The independent practice file is a worked reference.

**Practice:** Run lab_06.do. Identify the true coefficient, the short slope's probability limit and the two fits from 4,000 observations. Compare the two sampling distributions as sample size grows. Explain the separate measurement-error result. In schools.csv, regress score on staffing, language share and income. Identify the largest Cook distance and compare the staffing slope with and without that district. Report the result as sensitivity analysis. Retain your commands, log and interpretation.

### 60. Separate simulation truth from estimated evidence: explanation

> **Previous**  The lab separates results with known targets from a check on actual schools.  
> **Next**  When will collecting more observations help us answer the question?  

With 4,000 observations the slopes are 1.5163 without ability and 0.9977 with it. As samples grow, the distributions narrow around 1.5 and 1. The separate noisy input gives 0.5178.

The true slope stays at one. When we leave out the common cause, the fitted slope approaches one and a half. With four thousand observations, we estimate about one point five two without the control and about one with it. In a separate experiment, measurement error gives an estimate of about zero point five two, close to its limit of one half.

Now check the actual districts. Number the rows before sorting. Row four hundred and five has the largest Cook's distance, about zero point one six. Leaving it out changes the staffing slope from about minus zero point zero seven to minus zero point zero nine. Investigate the record before deciding whether to exclude it.

The simulation sets the direct effect to 1. Omitting the common cause gives a probability limit of 1.5.

Real-data sensitivity: staffing slope \(-0.068776\rightarrow-0.093391\).

Original row 405 has the largest Cook’s distance (0.156537). Investigate before excluding it.

### 61. Choose a remedy for the named problem

> **Previous**  Omitting district row 405 changes the slope enough to warrant a closer look.  
> **Next**  How should we handle a unit error and a genuinely high earner?  

More observations, better measurement and better design do different jobs.

If uncertainty is large under a credible comparison, more informative observations may help. If classical regressor error is the issue, better measurement or a justified measurement-error strategy may be needed. If an omitted factor drives treatment selection, collecting more of the same comparison may only make the bias more precise.

State the problem before proposing a remedy. This makes the analysis useful to a reader deciding whether to fund new data, redesign a study or use a different estimator. A small p-value from a large sample is not the final objective. A well-supported answer to the empirical question is.

If uncertainty is large under a credible comparison, more informative observations may help.

State the problem before proposing a remedy.

**Practice:** Would collecting more reports of the same systematically misrecorded input fix its units?

**Explanation:** No. Verify the recording rule against the source before increasing the sample.

### 62. What would you send back to the data team?

> **Previous**  Greater precision cannot correct a systematic error in the comparison.  
> **Next**  What changes when the observations follow each other over time?  

One observation reports yearly earnings in a column intended for monthly earnings. Another is a verified high earner.

Specify a correction, a sensitivity estimate and the rows used in the main fit.

Why would deleting both rows be a different analysis?

**Solution**

Correct the unit using the source record. Retain the genuine earner when the target includes such workers. Report how the result changes when this worker is left out and explain why.

### 63. From data problems to ordered observations

> **Previous**  Correct the unit error and check sensitivity to the verified high earner.  
> **Week 9**  Did accidents change because of a law or a seasonal pattern?  

A safety campaign in May may affect June crashes. That is a lagged response. June crashes may then change July enforcement. That is feedback.

A variance correction changes how uncertainty is calculated. Weighting changes how the line is fitted. A measurement or selection problem may change the relationship that the data can identify. We should name the problem before selecting a command.

The next block follows observations through time. Time ordering creates new possibilities for lagged responses and feedback, and changes the assumptions needed for both coefficients and uncertainty.

When the same location reports every month, what might a change in one month tell us about the next?

## Appendix

Further examples, practice and technical derivations for study after class.

### 64. A robust Wald test uses the covariance of the restrictions

> **In class**  Time order lets earlier inputs affect later outcomes and allows feedback.  
> **Next**  How does Cook’s distance extend the idea of a scaled residual?  

Optional matrix method. Each row of \(R\) forms one of \(q\) independent combinations of \(p\) coefficients. The proposed values are \(r\). Assume independent observations, valid large-sample normal inference and an invertible covariance for these combinations.

The matrix version of the robust formula collects all coefficients at once. Let X have one row for each observation, with the intercept and regressors in its columns. Let x i be the corresponding column of regressor values. The middle term in the displayed H C zero covariance adds a contribution from each observation, weighted by its squared fitted residual. The factors on either side translate those contributions into coefficient uncertainty.

Look at the two symbols that sound alike. Capital R is a matrix. Each row describes one restriction. Lowercase r is a list of the values proposed under the null. Apply the rows of capital R to the estimated coefficients. Subtract the proposed values. Call the resulting differences g. Their estimated covariance is capital R times the estimated coefficient covariance matrix times the transpose of capital R.

The Wald statistic is the squared distance of g from zero, using this covariance to account for different scales and co-movement. With independent restrictions, a nonsingular restriction covariance and the appropriate large-sample conditions, its null reference is chi squared with q degrees of freedom. For a single restriction this distance is the squared t statistic. Use a covariance estimator suited to the sampling and dependence structure.

\(\widehat V_{\mathrm{HC0}}=(X^\prime X)^{-1}\left[\sum_i x_i x_i^\prime\widehat u_i^2\right](X^\prime X)^{-1}\)

\(\begin{aligned}H_0&\colon R\beta=r\\[2pt]g&=R\widehat\beta-r\\[2pt]R&\in\mathbb R^{q\times p}\end{aligned}\)

\(W=g^\prime(R\widehat V R^\prime)^{-1}g\xrightarrow{d}\chi_q^2\quad\text{under } H_0\)

For one restriction, \(W=t^2\).

### 65. Residual scaling and Cook’s distance answer different diagnostic questions

> **Previous**  The joint test uses the covariance of the estimated restrictions.  
> **Week 9**  Did accidents change because of a law or a seasonal pattern?  

Leverage \(h_i\) measures how strongly an outcome pulls its own fitted value. With common variance and uncorrelated errors, scale each gap using \(s\), the estimated error standard deviation. Cook’s distance measures how much the fitted values change when a row is removed.

The OLS hat matrix maps the observed outcome vector to its fitted values. Its diagonal entry h i is the leverage of observation i. The average leverage is p divided by n, where p includes the intercept. Under the conventional variance model, residual i has variance sigma squared times one minus h i. Dividing a residual by its estimated scale gives an internally studentized residual.

Cook's distance combines residual size with leverage to describe how omitting a case can change the fitted coefficient vector. Its displayed formula uses p equal to the total number of fitted coefficients. A value above a rule-of-thumb threshold is an investigation signal, not a formal proof that a valid observation should be removed. Check coding and units, then report a clearly specified sensitivity comparison.

\(h_i=[X(X^{\prime} X)^{-1}X^{\prime}]_{ii}\), \(\sum_i h_i=p\).

Internally studentized residual: \(r_i=\widehat u_i/[s\sqrt{1-h_i}]\).

Cook distance: \(D_i=\dfrac{\widehat u_i^2}{p s^2}\dfrac{h_i}{(1-h_i)^2}\).

## Worked example · Does the line move?

**Class slide 6**  Keep the fitted line fixed and change how you calculate its uncertainty.

For independent observations, the error variance grows with income. On the same sample, the fitted slope is 3. The conventional standard error is 1 and the robust one is 2.

What changes when we allow the variance to differ?

The line stays in place when we change how we measure uncertainty. A larger robust standard error makes the same estimate less convincing.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&slide=4&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  Which observations contribute most to the variance of a simple slope?
