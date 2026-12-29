# 08. Heteroskedasticity and imperfect data

Match a variance correction, a different estimator or a data audit to the problem.

## Full class

### 01. Which regression problem needs which response?

Can a model predict both groups correctly on average and still miss by much more in one group?

Imagine two groups of districts. Both groups have average errors of zero, but one has many more large misses in either direction. This difference in error variance is called heteroskedasticity. It can make the usual standard errors misleading even when the regression gets the average right.

We first derive robust covariance, then use variance diagnostics and an explicit weighting model. We next consider measurement error, missing observations and influential cases. Those problems can change the coefficient or the population represented. Naming the source of the problem is what makes the choice of method useful.

Unequal error variance changes how we calculate uncertainty. Weighting needs its own justification.

Measurement error and sample selection can change what the estimated slope measures.

### 02. Unequal error spread is heteroskedasticity

It concerns the error variance at different regressor values.

Heteroskedasticity means that the conditional error variance differs across observations. For example, districts with similar observed staffing can still have different degrees of score variation depending on their size or background. The constant-variance alternative is homoskedasticity.

Look at the errors around zero. At first, every group has the same spread. Now let the points fan out to the right. The orange guides show how the range widens, even though the errors still average zero at every input.

Unequal variance does not by itself invalidate the OLS coefficient under exogeneity. It changes the conventional variance calculation and the classical efficiency comparison. This is why we need to separate an assumption about the average error from an assumption about its spread. An inference correction cannot repair an incorrect conditional mean or an endogenous policy variable.

\(E(u_i\mid X_i)=0\) concerns the mean

\(\operatorname{Var}(u_i\mid X_i)\) concerns spread

### 03. A DAG does not encode the size of the noise

Use a mean-zero innovation with a regressor-dependent scale.

An innovation is a new unpredictable disturbance. Let epsilon be independent of X, with mean zero and variance one. In this model, the outcome equals an intercept plus a staffing slope times X, plus sigma of X times epsilon. Sigma of X is a positive scale factor that can change with staffing.

The regression error u is the scaled innovation, so its conditional mean is zero while its conditional variance is sigma of X squared. Unequal spread can therefore coexist with a valid conditional-mean comparison. The DAG shows X and the independent innovation entering the outcome. The equation, rather than the arrow pattern alone, specifies how the noise scale changes.

Compare this with a diagram containing an unmeasured common cause of X and the outcome. That second story threatens identification. Robust SEs address an uncertainty calculation in the first story. They do not make the second story disappear. This distinction is why a causal graph and an error-variance assumption have different jobs.

\(Y=a+bX+\sigma(X)\varepsilon\)

\(E(u\mid X)=0,\quad\operatorname{Var}(u\mid X)=\sigma(X)^2\)

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=3&v=04f661a89d85). Trace the paths and explain why each one is open or blocked.

### 04. Can two groups have one regression line?

At a fixed income, saving is 100 on average. One group saves 90 or 110 with equal probability. Another saves 70 or 130.

Compute each conditional mean and variance.

What would a graph of the signed gaps show that a mean line misses?

**Solution**

Both means are 100. Variances are 100 and 900. The second group has a wider vertical spread around the same line.

### 05. Robust covariance replaces a constant-variance calculation

Week 4 gave \(w_i=rX_i/\sum_j rX_j^2\). Now let each district have its own conditional error variance \(\sigma_i^2\).

Recall the weighted sum that gives the staffing slope error. The weights are fixed when we condition on the regressors. If errors across districts are uncorrelated, its variance is a sum. Square each weight, multiply it by that district's error variance, then add. A district with both a large weight and a large error variance can contribute a lot.

The basic heteroskedasticity robust estimator replaces each unknown variance by the squared fitted residual. H C means heteroskedasticity consistent. This first version is H C zero.

Stata’s usual robust option uses H C one. Multiply H C zero by n divided by n minus p, counting the intercept in p. The fitted line stays the same, so the two calculations use the same residuals. The approximation needs independent sampling and suitable finite moments. We will use a different covariance method when observations share shocks.

With slope weights \(w_i\), \(\operatorname{Var}(\widehat\beta_1\mid\mathcal X)=\sum_i w_i^2\sigma_i^2\).

HC0 estimates this by \(\sum_i w_i^2\widehat u_i^2\).

HC1 multiplies HC0 by \(n/(n-p)\). The same OLS fit supplies the residuals.

### 06. Which observations carry the uncertainty?

With a constant and one regressor, set \(x_i=X_i-\bar X\) and \(S=\sum x_i^2\). Assume conditionally uncorrelated errors with variance \(\sigma_i^2\).

The slope error is \(\sum_i(x_i/S)u_i\).

Compute its variance by squaring each weight. Which observations matter most?

**Solution**

The variance is \(\sum_i x_i^2\sigma_i^2/S^2\). A large error variance matters especially where the regressor lies far from its mean.

### 07. Use a residual in place of an unknown error

A simple robust estimate substitutes squared fitted residuals for the variances. Consider centred inputs \((-2,-1,1,2)\) and residuals \((1,-2,2,-1)\).

The squared inputs add to 10. Multiply each squared input by its squared residual.

Find the uncorrected robust variance estimate. Is one squared residual a precise estimate for one district?

Centred input | −2 | −1 | 1 | 2
--- | --- | --- | --- | ---
Residual | 1 | −2 | 2 | −1
Product of squares | ? | ? | ? | ?

**Solution**

Centred input | −2 | −1 | 1 | 2
--- | --- | --- | --- | ---
Residual | 1 | −2 | 2 | −1
Product of squares | 4 | 4 | 4 | 4

The four products are each 4. The estimate is \(16/100=0.16\). The large-sample justification concerns the weighted sum. Four rows illustrate the arithmetic only.

### 08. How can the decision change without refitting?

The slope is 0.6. The conventional standard error is 0.25 and the robust one is 0.40.

Calculate the two statistics for testing zero in a large independent sample.

Compare each with 1.96. What assumption should guide the choice?

**Solution**

The statistics are 2.4 and 1.5. If conditional spread can vary, use a valid robust procedure. Decide from the sampling and variance model before reading significance.

### 09. How do we test two restrictions robustly?

A Wald test measures how far the unrestricted estimates are from the null, accounting for uncertainty. Suppose two zero restrictions give robust t statistics 2 and 1.5.

In this illustration the two estimates have zero estimated covariance. Square and add the statistics.

Compare with the two-restriction large-sample cutoff 5.991.

**Solution**

The statistic is \(4+2.25=6.25\). Reject at five percent under the stated conditions. With nonzero covariance use the joint test after robust estimation.

### 10. Can we test a missing slope using only the restricted model?

In a wage regression, test whether experience squared adds information beyond schooling and experience. Independent workers may have different error variances.

The restricted model leaves out the square. Call its fitted residual \(e_i\).

Which part of experience squared gives genuinely new variation?

**Solution**

Regress experience squared on the same constant, schooling and experience. Save the residual \(r_i\). This removes the variation in the proposed term that the existing regressors already explain.

### 11. Build a robust LM test one product at a time

For worker \(i\), multiply the two residuals to form \(g_i=r_i e_i\). Under the null, the population counterpart has mean zero.

With independent draws, a correctly specified null mean, finite product variance and sufficient variation, standardize the sum by \(\sqrt{\sum_i g_i^2}\).

Why use the individual squared products instead of one common error variance?

**Solution**

They allow each row to contribute according to its own spread and residualized input. Squaring the standardized sum gives \(LM=(\sum_i g_i)^2/\sum_i g_i^2\). For one restriction its large-sample null reference is chi-squared with one degree of freedom.

### 12. Test the missing term with unequal error variances

In a constructed sample of 400 workers, \(\sum_i g_i=30\) and \(\sum_i g_i^2=200\).

Reconstruct the robust statistic. The five percent critical value for one restriction is 3.841.

Can we tell from the test whether the wage profile bends upwards or downwards?

**Solution**

\(LM=30^2/200=4.5\). Reject the restriction at five percent using the large-sample reference. The squared statistic carries no sign. Fit the expanded equation to estimate the direction and size of the curvature.

### 13. Look for a variance pattern before choosing a remedy

A squared residual is an observable clue about error spread.

The population error is not observed. After fitting the staffing equation, we can examine residuals, the observed scores minus their fitted predictions. Squaring a residual records its size without cancelling positive and negative errors. The plot shows these squared residuals against language composition in the actual district data.

The gold points average squared residuals within five ranges of language share. A changing pattern motivates a variance question, but it does not prove the proposed mean equation is correct. An omitted nonlinear mean can also create a residual pattern. Check the economic specification, then use a formal diagnostic to state precisely which variance restriction is being examined.

Residual: observed outcome minus fitted outcome.

Squared residual: \(\widehat u_i^2\).

Gold: average squared residual within each of five language-share ranges.

### 14. Could a curved mean resemble a variance problem?

Fit a straight line to a curved relationship. Residuals tend to be positive at both ends and negative in the middle.

Before squaring anything, group neighbouring fitted values and inspect the average signed residual.

Why might a plot of squared residuals alone mislead us?

**Solution**

Systematic errors in the mean also enlarge squared residuals. Check the mean pattern first, then revisit spread around the revised mean.

### 15. Breusch–Pagan turns the variance question into a test

The Breusch–Pagan (BP) test asks whether staffing and language share help predict squared residuals.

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

### 16. Turn a variance pattern into a test

Fit the outcome equation and keep its squared residuals. In an auxiliary regression explain them using income and district size with a constant.

Suppose \(n=300\) and the auxiliary \(R^2=0.024\). Use the large-sample studentized test under independent sampling and the usual null regularity conditions.

Calculate the statistic and count the tested slopes.

**Solution**

The statistic is \(300(0.024)=7.2\). With two independent slopes the five percent cutoff is 5.991. The test detects a variance pattern but does not supply the correct weights.

### 17. White allows a broader variance pattern

Use the same error and sampling conditions as for the preceding test. Check that the five new slopes are jointly estimable.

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

### 18. Which columns belong in the White test?

The original model has two continuous inputs \(X\) and \(Z\) plus an intercept.

Build the auxiliary regression using levels, squares and their product.

How many independent slopes are tested if none of these columns repeats a linear combination of the others or the constant?

**Solution**

Use \(X,Z,X^2,Z^2,XZ\). There are five restrictions if none of these columns is an exact linear combination of the others and the intercept.

### 19. What changes if one input is an indicator?

Replace \(Z\) with an indicator taking only zero and one. Keep the constant and the continuous input.

Evaluate \(Z^2\) at both possible values.

Count the remaining slopes if both groups have enough distinct values of \(X\).

**Solution**

Because \(Z^2=Z\), we keep \(X,Z,X^2,XZ\). With four independent slopes the reference uses four degrees of freedom.

### 20. How broad should the diagnostic be?

For the four-slope check take \(n=200\) and \(R^2=0.045\).

Compare the statistic with the five percent cutoff of 9.488.

Does this result justify assuming every district has the same error variance?

**Solution**

The statistic is 9, below the cutoff. We did not detect the tested pattern. A short sample may have little power against other patterns.

### 21. Weighted least squares changes how the line is fitted

Here \(n_i\) is district enrolment. STR is students per teacher and EL is the English-learner percentage.

With robust OLS we keep the fitted line and revise its uncertainty. Weighted least squares, or WLS, changes the line itself. Think of two districts with the same residual. If one receives twice the weight, its squared residual counts twice as much. Give each district a positive weight. Multiply its squared residual by that weight before adding the loss. Districts with larger weights contribute more to the fitting objective.

If error variances are known up to a common scale, inverse-variance weights can improve precision under a correct mean model and independent errors. A district average might have a variance proportional to one over enrolment if pupil errors are independent with the same variance. That suggests weighting by enrolment. Pupils in a district can also share shocks, so explain why the model is plausible before using those weights.

To see the weighted calculation as ordinary least squares, multiply each row by the square root of its weight. Transform the outcome, every regressor and the column of ones. Keeping a new, unweighted intercept would change the model you fit.

WLS minimises \(\sum_i w_i(y_i-a-b_1STR_i-b_2EL_i)^2\).

Candidate model: \(\operatorname{Var}(u_i\mid X_i,n_i)=\sigma^2/n_i\Rightarrow w_i=n_i\).

Multiply \(y_i\), every regressor and the constant by \(\sqrt{n_i}\).

### 22. How much weight should the noisier estimate get?

Two independent surveys estimate the same district mean without bias. Originally both have standard deviation 2.

Two equally reliable district surveys receive equal weight.

Now suppose the second estimate has twice the standard deviation of the first.

Its variance is four times as large, so inverse variance weighting gives it only a quarter as much weight.

With equal precision each receives half the total weight.

Raise the second standard deviation to 4. Its variance rises from 4 to 16.

The weight ratio is \((1/16)/(1/4)=1/4\). Normalized weights are 0.8 and 0.2.

### 23. What does the weighted mean predict?

The survey estimates are 70 and 90 with variances 4 and 16. Use weights 0.8 and 0.2.

Compare the weighted average with the ordinary average.

Use independence to compare their variances. Which assumption makes this a meaningful efficiency comparison?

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

### 24. How do the weights change a regression row?

Suppose \(Y_i=a+bX_i+u_i\) and the conditional error standard deviation is proportional to a known positive number \(s_i\).

Divide the equation by \(s_i\). The transformed outcome is \(Y_i/s_i\).

What are the two transformed regressors? Why is a fresh column of ones usually wrong?

**Solution**

They are \(1/s_i\) and \(X_i/s_i\). Least squares on those columns with no extra constant minimises \(\sum_i (Y_i-a-bX_i)^2/s_i^2\).

### 25. Read a weighted fit without assuming it must be better

A variance model and an economic target both matter.

In the actual school data, enrolment weighting changes the staffing slope from -1.101 to -1.326. The corresponding heteroskedasticity-robust standard errors are 0.433 and 0.661. The weighted estimate is not automatically more precise. The proposed inverse-enrolment variance model can be a poor description of district-level errors.

The enrolment-weighted fit gives larger districts more influence. If the conditional mean is misspecified, it can also change the approximation target. The same weighted coefficient is reproduced by the transformed regression in the do-file. That verifies the calculation, not the variance model or a causal staffing effect. Explain why the weights suit the question, use a justified uncertainty calculation, and report sensitivity to weighting.

OLS and WLS use the same 420 districts.

The transformed regression reproduces the weighted coefficient.

Weighting does not remove an omitted common cause.

**Practice:** Use enrol in variance.csv. Which column is easy to forget when transforming the weighted model?

**Explanation:** Multiply the constant column by the square root of enrolment as well.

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

### 26. When should a larger district receive more weight?

Within each district suppose pupil errors are independent, share variance 100 and have mean zero. A district mean averages \(m\) pupils.

Compare the variances for 25 and 100 pupils.

What happens to the weight ratio if every pupil also shares a district shock with variance 4 independent of pupil errors?

**Solution**

Without the shock variances are 4 and 1. With the shock they are 8 and 5. The larger district’s relative weight falls from 4 to \(8/5\).

### 27. Generalised least squares includes variance and dependence

WLS is one special case of a broader transformation idea.

Variance describes each error's spread. Covariance describes how two errors move together. Generalised least squares, or GLS, uses an assumed structure for both to transform the regression into an equation with equal-variance errors and zero covariance between different errors. Weighted least squares is the special case with unequal variances but no cross-observation error covariance.

Feasible GLS first estimates the variance or dependence structure and then performs the transformation. Its precision advantage depends on a credible mean equation, exogeneity and a sufficiently accurate error model. Estimating that structure adds uncertainty. For independent districts with uncertain variance patterns, robust OLS is a defensible starting point. For dated errors that move together, a model of that dependence may motivate another transformation. We return to that time-series case later. None of these transformations supplies a missing causal identification argument.

GLS: transform using the assumed error variances and covariances.

Feasible GLS: estimate that error structure before transforming.

Choose separately: mean specification, estimator and uncertainty calculation.

**Practice:** Would weighting remove an omitted cause related to staffing and scores?

**Explanation:** No. Justify the causal comparison separately from the error-variance model.

### 28. What if the variance is unknown?

Start with an ordinary fit. Use residuals to model expected squared errors as a positive function of observed inputs.

Predict a variance for each row, then weight by its reciprocal. This is feasible weighted least squares.

Which comparisons should appear in the report if the variance model is uncertain?

**Solution**

Show ordinary and weighted estimates on the same observations with suitable robust uncertainty. Inspect sensitivity to very large weights. Efficiency gains depend on the variance model and the mean specification.

### 29. Compare conventional and robust output

Same coefficients, different estimated uncertainty.

The conventional staffing standard error is 0.380. The heteroskedasticity robust standard error is 0.433. Both commands fit the same line to the same 420 districts, which is why their coefficients agree.

To ask whether staffing and language share both have zero slopes, run test str el after the robust fit. This is a joint Wald test: it measures how far the estimated slopes are from their proposed values, accounting for their estimated variances and how they move together. Stata uses the covariance from the fit when computing its test. The earlier loss-of-fit F formula uses a common error variance, so it does not give this robust test. This slope question is also different from the variance question in Breusch–Pagan.

After the robust fit, use test str el for the joint null of two zero slopes.

Use the covariance from the fitted model for joint inference.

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

### 30. Do not choose an SE by the resulting significance

Match it to the sampling and dependence structure.

A robust SE can be larger or smaller than its conventional counterpart. Choosing the smaller one to obtain a preferred conclusion would reverse the reasoning needed for credible inference. First ask how observations were obtained and how their errors might be related.

District-level independent sampling suggests one set of methods. Repeated observations on districts or common state-level shocks suggest others. Record the chosen method and its justification in the analysis plan. Then interpret the resulting uncertainty, including an inconvenient or inconclusive result. Statistical uncertainty is part of the evidence, not a nuisance to eliminate by selecting a formula.

Here X is training, Y is earnings, C is prior education and U is unmeasured motivation. Changing the covariance formula leaves the common-cause arrows unchanged. Conditioning on prior education can close its route, but unmeasured motivation still connects training and earnings. Use the DAG to discuss identification and the SE calculation to discuss uncertainty under the stated comparison. A preferred p-value cannot substitute for either argument.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=30&v=04f661a89d85). Try an available control and trace which routes open or close.

### 31. Robust does what?

The vce(robust) option estimates coefficient uncertainty allowing unequal error variance.

After changing regress y x to regress y x, vce(robust), which point estimate changes? Does this solve omitted-variable bias?

Keep the regression equation and sample fixed. Separate the fitted coefficient from the covariance calculation used for its uncertainty.

**Practice:** After changing regress y x to regress y x, vce(robust), which point estimate changes? Does this solve omitted-variable bias?

### 32. Robust does what?: explanation

Serial dependence means observations or errors on different dates are statistically related.

On the same sample the OLS coefficient does not change. The estimated covariance matrix changes, so SEs, intervals and tests can change. Heteroskedasticity-robust inference does not remove omitted-variable bias or automatically allow serial dependence.

On the same sample the OLS coefficient does not change. The estimated covariance matrix changes, so SEs, intervals and tests can change. Heteroskedasticity-robust inference does not remove omitted-variable bias or automatically allow serial dependence.

### 33. Measurement error creates a different source of inconsistency

Start from \(Y=a+\beta X+u\). Classical measurement error here means adding independent, mean-zero noise to \(X\).

Let X be the true input and W the measured input. The measurement adds a noise term M, so W equals X plus M. Suppose the outcome error u has mean zero at each true X, and M has mean zero and is independent of both X and u.

In the outcome equation, replace true X by measured W minus M. The new error contains minus beta times M. The measured input W also contains M. They now share a term, so the zero conditional-mean argument for the true input does not carry over to the measured one.

In this simple one-regressor model, the limiting slope is beta multiplied by the reliability ratio. The numerator is the variance of true X. The denominator adds the variance of the noise. If those two variances are equal, the slope moves halfway toward zero. This is attenuation. When errors in measurement are related to X or to the outcome error, the bias can go in a different direction.

Start with a slope of two. The true input is equally likely to be minus one or plus one. Add independent noise with the same two possibilities. Watch each point split horizontally. The input variance doubles, so the slope falls to one.

\(W=X+M,\quad Y=a+\beta W+(u-\beta M)\)

\(\operatorname{plim}\widehat b_W=\beta\dfrac{\operatorname{Var}(X)}{\operatorname{Var}(X)+\operatorname{Var}(M)}\)

### 34. Why does a reporting error enter twice?

True income \(X\) is recorded as \(W=X+v\). The outcome equation is \(Y=a+bX+u\).

Substitute \(X=W-v\). Identify the new error term.

Assume \(v\) is independent of both \(X\) and \(u\), and \(X\) is uncorrelated with \(u\). Is the new error uncorrelated with \(W\)?

**Solution**

The error is \(u-bv\). Its covariance with \(W\) is \(-b\operatorname{Var}(v)\). The recorded input contains the very noise that enters the new error.

### 35. Check attenuation in a separate generated comparison

Use a clean outcome equation and known noise variance.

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

### 36. Measurement error

Here \(X^*\) is the true input and \(x\) is the reading. Assume both true input and independent noise have positive finite variance.

Suppose our recorded input equals the true input plus measurement noise. The noise has mean zero, positive variance and is independent of both the true input and the outcome error. Assume the true input varies and is uncorrelated with the outcome error. If its slope is positive, where will the estimated slope settle as the sample grows?

Use the separate measurement-error experiment and its independence assumptions. Do not carry the omitted-factor experiment into this calculation.

**Practice:** Let \(W=X+M\), where true staffing \(X\) varies and mean-zero noise \(M\) has positive variance and is independent of both \(X\) and the error \(u\). Assume \(E[u\mid X]=0\). With a positive slope, where does simple OLS on recorded staffing settle?

### 37. Measurement error: explanation

Independent measurement noise can pull a simple regression slope toward zero.

Let X be true staffing and M the independent measurement noise. Recorded staffing W includes that noise. The new error includes the same noise multiplied by minus beta. Their covariance is therefore minus beta times the noise variance. With a positive slope and noise that varies, the simple regression slope settles between zero and the true slope. More observations cannot remove this attenuation.

Recorded staffing \(W=X+M\)

\(\operatorname{Cov}(W,u-\beta M)=-\beta\operatorname{Var}(M)\)

\(\operatorname{plim}\widehat b_W=\beta\dfrac{\operatorname{Var}(X)}{\operatorname{Var}(X)+\operatorname{Var}(M)}\)

### 38. Outcome noise has another role

Mean-zero independent outcome error need not attenuate the slope.

If the outcome is measured with an additional error unrelated to the regressors, that error enters the regression disturbance. Under the required mean assumptions, the coefficient can remain unbiased or consistent, while uncertainty increases. This differs from adding classical noise to a regressor.

The direction of measurement matters. Ask which variable is affected, whether the error is related to true values or other variables, and whether recording depends on the outcome. A generic statement that 'measurement error biases everything downward' would lose these distinctions. The data-collection process determines which model is plausible.

If the outcome is measured with an additional error unrelated to the regressors, that error enters the regression disturbance.

The direction of measurement matters.

### 39. Missing observations can change the population represented

Complete-case analysis needs a selection argument.

Suppose a study observes staffing and scores only for districts that submit complete records. S marks whether the record is observed. In this first diagram, the selection arrow starts at the included staffing input X. Districts at some staffing ratios might be more likely to report complete records. The unobserved error U is independent of X in this proposed model.

Trace a path from X to U after selecting observed records. The selection rule uses X alone, so conditioning on S does not open a route between them in this graph. With a correct conditional mean and enough variation in the observed inputs, the conditional slope can still be valid.

The sample can still contain a different mix of districts. Record who was lost and how the range of inputs changed. If the question concerns all districts, explain how your observed comparisons represent the ones that are missing. On the next slide, selection depends on the outcome and the causal argument changes.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=39&v=04f661a89d85). Try an available control and trace which routes open or close.

[Practice Q08.8](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=8&q=08.8)

**Practice:** Draw the selection diagram on paper. If a low score affects who replies, which arrow would you add? Predict what restricting the sample to replies could do.

### 40. What if only higher incomes are surveyed?

Suppose saving is \(Y=2+0.2X+u\), where \(X\) is income in thousands and \(E[u\mid X]=0\).

A survey invites only households with \(X>30\). All invited households reply.

Can the slope still be estimated? What would we hesitate to report?

**Solution**

With remaining income variation and a correctly specified common line, selection on income leaves the conditional error mean at zero in the observed range. Low-income behaviour remains unobserved.

### 41. A missing-data assumption should be stated in context

Explain what makes the analysed cases informative.

In this diagram, recording depends on the outcome. Look at the path from input X to error U. Both arrows point into Y, so Y is a collider on that path. S, the indicator that a record is observed, is a consequence of Y.

Select observed cases. Conditioning on S can open the path through Y, even though you did not put Y itself on the right-hand side of the regression. Among the recorded cases, the input may now predict part of the error. That threatens the zero conditional-mean condition.

Compare this with the previous slide, where selection depended only on X. In your own work, report which records are absent and what could explain it. A claim about the observed sample and a claim about all eligible units need different evidence.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=41&v=04f661a89d85). Try an available control and trace which routes open or close.

### 42. What if only large savers reply?

Keep the same saving rule but suppose a household responds only when \(Y>10\).

At income 30 a response requires \(u>2\). At income 50 it requires \(u>-2\).

Explain why respondents at low income are unusual even at the same income.

Income | 30 | 50
--- | --- | ---
Fitted saving | ? | ?
Error must exceed | ? | ?

**Solution**

Income | 30 | 50
--- | --- | ---
Fitted saving | 8 | 12
Error must exceed | 2 | −2

Low-income respondents need a favourable saving shock to appear. Their average error can be positive and change with income. The selected regression can miss the population slope.

### 43. Selection on observed inputs needs a conditional-mean argument

A nonrandom sample can preserve a coefficient while changing its target population.

Let S equal one when an observation is included in the analysed file. For the stated linear conditional-mean model, a useful condition is that the error still has mean zero given X and S equal to one. Selection depending only on observed X can preserve that condition when the original conditional mean is correct and selection carries no further error information.

This does not guarantee representativeness or support for every population prediction. Selecting districts by observed enrolment can remove part of the input range. Selection related to an outcome or an unobserved cause can instead alter the conditional error mean. The reason for missingness, the functional form and the target population all matter. A label such as complete cases alone does not establish validity.

Suppose some districts have missing income records. You could enter zero for a missing value and add an indicator to mark the missing entries. That keeps those districts in the fit. The indicator still leaves the differences in their true incomes unaccounted for. If income and staffing are related, the staffing slope can be biased even when the income entries go missing by chance. A complete-case fit uses the districts with all required variables. Use the selection argument above to assess that fit.

An observation enters the sample when \(S=1\). The key condition is \(E[u\mid X,S=1]=0\).

One sufficient restriction: \(P(S=1\mid X,u)=P(S=1\mid X)\), with \(E[u\mid X]=0\).

Preserved conditional coefficients do not imply population representativeness.

Filling missing inputs with zeros and adding an indicator can bias another slope, even if entries go missing by chance.

### 44. DAG practice: selection on an outcome descendant

Draw the arrows into sample inclusion. Which people are missing when we analyse only selected records?

Suppose X and the outcome disturbance U are independent before selection, both affect Y, and a record is observed depending on Y. Why can restricting attention to observed records create an X–U association? Compare this with selection depending only on included X.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&mode=class&page=44&v=04f661a89d85). Try an available control and trace which routes open or close.

**Practice:** Suppose X and the outcome disturbance U are independent before selection, both affect Y, and a record is observed depending on Y. Why can restricting attention to observed records create an X–U association? Compare this with selection depending only on included X.

### 45. DAG practice: selection on an outcome descendant: explanation

Conditioning on sample inclusion can connect a regressor to an outcome disturbance.

Both X and the error U affect the outcome Y. Their arrows meet at Y, so Y is a collider. The outcome affects whether a record is observed. That makes the observation indicator S a descendant of the collider. When we keep only observed cases, we condition on S. This can open the path between X and the error, even if they were independent before selection.

If selection instead depends only on included X and carries no extra information about U conditional on X, this particular path is not opened. The conditional slope may remain valid under a correct model and adequate support, although precision and the represented population can change. The selection mechanism, rather than missingness alone, determines the concern.

Y is a collider on \(X\rightarrow Y\leftarrow U\). The observation indicator S is its descendant. Conditioning on \(S=1\) can open the collider path, so the selected sample can violate the disturbance mean assumption even when the original sample satisfied it. If selection instead depends only on included X and carries no extra information about U conditional on X, this particular path is not opened. The conditional slope may remain valid under a correct model and adequate support, although precision and the represented population can change. The selection mechanism, rather than missingness alone, determines the concern.

### 46. Can weighting repair missing replies?

Suppose rural and urban households are equally numerous. Response probabilities are one quarter and one half, respectively.

Assume respondents represent their own location and both probabilities are known.

How many households should each response represent? What if response also depends on hidden saving shocks?

**Solution**

Weight a rural response by 4 and an urban response by 2. These weights correct location composition. They cannot recover unmeasured selection within location without additional assumptions.

### 47. Leverage and influence are different

An unusual regressor value need not be a bad observation.

An observation has high leverage when its regressor values are unusual relative to the rest of the sample. Think of a district with a staffing ratio far beyond the others. If it lies close to the line implied by the main group, it may have high leverage without greatly changing the fitted slope. A large residual instead means that its outcome lies far from the fitted prediction.

Influence asks how much the fitted result changes when that observation is omitted or perturbed. A distant-X observation that also lies far above the main pattern can rotate the fitted line substantially. Check its coding, measurement and relevance to the target population, then conduct a sensitivity analysis: compare the estimates after a specified change, such as refitting with and without the case. An influential observation is a reason to investigate the evidence, not an automatic reason to delete a valid case.

Leverage: unusual regressor values.

Large residual: unusual outcome given the fitted predictors.

Influence: material change in the fitted result when the case changes.

[Practice Q08.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=8&q=08.2)

**Practice:** Investigate the most influential district. What evidence could justify correcting it?

### 48. Which point can pull the line?

A worker with ordinary schooling earns far more than predicted. A second has unusually long schooling and earnings close to the fitted line.

The first has a large residual. The second has unusual inputs and therefore potentially high leverage.

Which deletion would change the slope more? Can we tell from these descriptions?

**Solution**

We need both the residual size and the leverage. Refit without each observation and compare the actual coefficient changes. Check source records before excluding either worker.

### 49. Why scale a residual by its leverage?

Leverage \(h_i\) measures how strongly a row’s own outcome affects its fitted value. Under the conventional model the residual standard deviation is \(\sigma\sqrt{1-h_i}\).

Two residuals equal 3, the fitted error scale is 2 and leverages are 0.10 and 0.75.

Divide each residual by its estimated standard deviation.

**Solution**

The scaled residuals are about 1.58 and 3. The high-leverage observation can pull its fitted value closer to itself, so the same raw miss is more surprising there.

### 50. How far did the fitted values move?

Cook’s distance measures the overall change in fitted values after removing one observation. Let \(p\) count fitted coefficients and \(r_i\) be the scaled residual.

Use \(D_i=(r_i^2/p)h_i/(1-h_i)\) with \(p=3\).

Compare the two observations from the preceding calculation.

**Solution**

The distances are about 0.093 and 9. The second deserves close inspection. A genuine household can be influential without being a data error.

### 51. Influence

Would a district far from the other income values matter if it lay exactly on the fitted line?

A high-income district sits far from the remaining x values. Must it be deleted?

Distinguish an unusual X value from a case that materially changes the fitted line. Describe an investigation before deciding whether to exclude it.

**Practice:** A high-income district sits far from the remaining x values. Must it be deleted?

### 52. Influence: explanation

Leverage measures the opportunity to move the line. Influence depends on the observed outcome too.

No. A distant x value can have high leverage. Influence also depends on its residual and its effect on the fit. Verify the observation, explain substantive relevance and show defensible sensitivity analysis. Delete a confirmed error for a documented reason, not because it changes significance.

No. A distant x value can have high leverage. Influence also depends on its residual and its effect on the fit. Verify the observation, explain substantive relevance and show defensible sensitivity analysis. Delete a confirmed error for a documented reason, not because it changes significance.

### 53. Choose the covariance and estimator for the stated problem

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

### 54. Choose the covariance and estimator for the stated problem: explanation

Match each correction to the assumption that failed.

If only the spread varies across independent districts, robust standard errors can help. If staffing is measured poorly, compare the records with payroll data in a representative validation sample. If some districts never respond, try following them up. Weighting by observed characteristics needs respondents who represent missing districts within those groups and a positive chance of response. A different standard error cannot supply that evidence.

For unequal spread across independent districts, retain OLS with robust inference under a correct mean.

Check staffing against payroll records in a representative sample.

Follow up nonrespondents. Weighting requires comparability within observed groups and positive response probabilities.

### 55. Sensitivity analysis answers a stated question

Change one defensible feature and explain the comparison.

Sensitivity analysis examines how conclusions change under plausible alternative choices, such as a sample restriction, transformation or influential observation. It is most informative when the choice is linked to a substantive concern, rather than selected after seeing which result is convenient.

For example, compare a fitted income relationship with and without one verified extreme-income record and show the range supported by each sample. Report why the record is unusual and whether excluding it changes the target population. The exercise can reveal fragility without declaring either model automatically correct.

Sensitivity analysis examines how conclusions change under plausible alternative choices, such as a sample restriction, transformation or influential observation.

For example, compare a fitted income relationship with and without one verified extreme-income record and show the range supported by each sample.

### 56. The data audit belongs before the policy sentence

Units, ranges and recording rules affect interpretation.

Check how variables were measured, whether their ranges are possible and whether units changed over time or across sources. A thousand-dollar income variable interpreted as dollars creates a thousand-fold coefficient mistake even if the regression runs successfully.

Record sample restrictions and verify identifiers before merging data. A repeated identifier may represent genuine repeated observations or accidental duplicates. The appropriate response depends on the unit of observation. These checks are practical parts of applied econometrics because they determine which statistical and economic comparisons the software is actually computing.

Check how variables were measured, whether their ranges are possible and whether units changed over time or across sources.

Record sample restrictions and verify identifiers before merging data.

### 57. Separate simulation truth from estimated evidence

Write down the known slope and the value the short regression approaches before opening the simulated results.

Run the sixth lab file. Start with the simulated sample of four thousand observations. What is the true coefficient in the first experiment? Where does the short regression slope settle as the sample grows? Compare the two estimates with their respective targets. Then explain the separate experiment with measurement error.

Then use the actual schools.csv data. Fit score on staffing, language share and income. Identify the largest Cook distance and compare the staffing slope with and without that district. Cook distance summarises how much omitting a case changes the fitted regression. Report this as sensitivity, not an instruction to delete it. Write and run your own commands, then save the code, execution log and an explanation in your own words. The independent practice file is a worked reference.

**Practice:** Run lab_06.do. Identify the true coefficient, the short slope's probability limit and the two fits from 4,000 observations. Compare the two sampling distributions as sample size grows. Explain the separate measurement-error result. In schools.csv, regress score on staffing, language share and income. Identify the largest Cook distance and compare the staffing slope with and without that district. Report the result as sensitivity analysis. Retain your commands, log and interpretation.

### 58. Separate simulation truth from estimated evidence: explanation

Compare the estimates with both the true slope and the predicted limit.

In the simulation, omitting the common cause moves the target from one to one and a half. The large sample gives about one point five two without the control and about one with it. In the separate measurement error experiment, the estimate is about zero point five two, close to its limit of one half.

Now check the actual districts. Number the rows before sorting. Row four hundred and five has the largest Cook's distance, about zero point one six. Leaving it out changes the staffing slope from about minus zero point zero seven to minus zero point zero nine. Investigate the record and explain the sensitivity before deciding whether exclusion is defensible.

The simulation sets the direct effect to 1. Omitting the common cause gives a probability limit of 1.5.

Real-data sensitivity: staffing slope \(-0.068776\rightarrow-0.093391\).

Original row 405 has the largest Cook’s distance (0.156537). Investigate before excluding it.

### 59. Choose a remedy for the named problem

More observations, better measurement and better design do different jobs.

If uncertainty is large under a credible comparison, more informative observations may help. If classical regressor error is the issue, better measurement or a justified measurement-error strategy may be needed. If an omitted factor drives treatment selection, collecting more of the same comparison may only make the bias more precise.

State the problem before proposing a remedy. This makes the analysis useful to a reader deciding whether to fund new data, redesign a study or use a different estimator. A small p-value from a large sample is not the final objective. A well-supported answer to the empirical question is.

If uncertainty is large under a credible comparison, more informative observations may help.

State the problem before proposing a remedy.

### 60. What would you send back to the data team?

One observation reports yearly earnings in a column intended for monthly earnings. Another is a verified high earner.

Specify a correction, a sensitivity estimate and the rows used in the main fit.

Why would deleting both rows be a different analysis?

**Solution**

Correct the unit using the source record. Retain the genuine earner when the target includes such workers. Report how the result changes when this worker is left out and explain why.

### 61. From data problems to ordered observations

A lagged response arrives later. Feedback occurs when an outcome also affects a future input.

A variance correction changes how uncertainty is calculated. Weighting changes how the line is fitted. A measurement or selection problem may change the relationship that the data can identify. We should name the problem before selecting a command.

The next block follows observations through time. Time ordering creates new possibilities for lagged responses and feedback, and changes the assumptions needed for both coefficients and uncertainty.

From data problems to ordered observations

## Appendix

Further examples, practice and technical derivations for study after class.

### 62. A robust Wald test uses the covariance of the restrictions

Nonsingular means the covariance matrix can be inverted. Redundant restrictions can prevent this.

The matrix version of the robust formula collects all coefficients at once. Let X have one row for each observation, with the intercept and regressors in its columns. Let x i be the corresponding column of regressor values. The middle term in the displayed H C zero covariance adds a contribution from each observation, weighted by its squared fitted residual. The factors on either side translate those contributions into coefficient uncertainty.

Look at the two symbols that sound alike. Capital R is a matrix. Each row describes one restriction. Lowercase r is a list of the values proposed under the null. Apply the rows of capital R to the estimated coefficients. Subtract the proposed values. Call the resulting differences g. Their estimated covariance is capital R times the estimated coefficient covariance matrix times the transpose of capital R.

The Wald statistic is the squared distance of g from zero, using this covariance to account for different scales and co-movement. With independent restrictions, a nonsingular restriction covariance and the appropriate large-sample conditions, its null reference is chi squared with q degrees of freedom. For a single restriction this distance is the squared t statistic. Use a covariance estimator suited to the sampling and dependence structure.

\(\widehat V_{\mathrm{HC0}}=(X^\prime X)^{-1}\left[\sum_i x_i x_i^\prime\widehat u_i^2\right](X^\prime X)^{-1}\)

\(\begin{aligned}H_0&\colon R\beta=r\\[2pt]g&=R\widehat\beta-r\\[2pt]R&\in\mathbb R^{q\times p}\end{aligned}\)

\(W=g^\prime(R\widehat V R^\prime)^{-1}g\xrightarrow{d}\chi_q^2\quad\text{under } H_0\)

For one restriction, \(W=t^2\).

### 63. Residual scaling and Cook’s distance answer different diagnostic questions

\(s\) estimates the error standard deviation. The factor \(\sqrt{1-h_i}\) adjusts the residual scale for leverage.

The OLS hat matrix maps the observed outcome vector to its fitted values. Its diagonal entry h i is the leverage of observation i. The average leverage is p divided by n, where p includes the intercept. Under the conventional variance model, residual i has variance sigma squared times one minus h i. Dividing a residual by its estimated scale gives an internally studentised residual.

Cook's distance combines residual size with leverage to describe how omitting a case can change the fitted coefficient vector. Its displayed formula uses p equal to the total number of fitted coefficients. A value above a rule-of-thumb threshold is an investigation signal, not a formal proof that a valid observation should be removed. Check coding and units, then report a clearly specified sensitivity comparison.

\(h_i=[X(X\prime X)^{-1}X\prime]_{ii}\), \(\sum_i h_i=p\).

Internally studentised residual: \(r_i=\widehat u_i/[s\sqrt{1-h_i}]\).

Cook distance: \(D_i=\dfrac{\widehat u_i^2}{p s^2}\dfrac{h_i}{(1-h_i)^2}\).

## Worked example · Does the line move?

For independent observations, the error variance grows with income. On the same sample, the fitted slope is 3. The conventional standard error is 1 and the robust one is 2.

What changes when we allow the variance to differ?

The line stays in place when we change how we measure uncertainty. A larger robust standard error makes the same estimate less convincing.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=08&slide=3&v=04f661a89d85&study=d4982f7d7137#example)
