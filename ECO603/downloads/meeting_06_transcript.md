# 06. OLS asymptotics

Decide whether collecting more data would solve the problem in an estimate.

## Core lesson

### 01. Can a larger dataset rescue a biased design?

A simulation generates artificial samples under rules we choose. A consistent estimator gets close to its target as samples grow.

Asymptotics studies what happens to statistical procedures as sample size grows. Large administrative datasets often produce small SEs. That is useful when the comparison estimates the intended effect, but it can make a flawed comparison look very convincing. Today we will construct data where the true coefficient is known and observe what increases in sample size actually do.

The simulation distinguishes a short regression omitting ability from a longer regression that includes it. The true direct X coefficient is one. The short slope approaches one and a half in this constructed population. Watching the distributions narrow around different values makes consistency and bias visible before we return to imperfect real-world records.

### 02. Define the simulation as an economic thought experiment

\(A\) is ability, \(V\) is the other input to \(X\), and \(U\) is unexplained outcome noise.

Let ability and a second noise term be independent standard-normal variables. Define X as ability plus that noise. Define Y as one plus X plus ability plus an independent outcome error. A standard-normal variable has mean zero and variance one. The normal shape is a convenient teaching choice, not a claim about real ability.

Ability affects Y directly and is related to X. The constructed model therefore gives a clear omitted-variable problem. Because we choose the population, we can compare estimates with its known coefficients. In real research we do not have that advantage, which is why simulations support understanding rather than prove a real design valid.

\(X=A+V\)

\(Y=1+X+A+U\)

\(A,V,U\) independent, with mean zero and variance one

### 03. Unbiasedness and consistency ask different questions

Unbiasedness concerns the average estimate at a given sample size. Consistency concerns its limit.

Imagine repeating a study with a hundred observations. If the average of those estimates equals the target, the estimator is unbiased at that sample size. Now try larger and larger samples. If the estimates gather around the target, the estimator is consistent. A method can start with some bias and still converge to the right value. The short regression in our simulation will illustrate the opposite problem: the estimates can gather tightly around the wrong value.

Pick a small distance from the target. As the sample grows, the probability that the estimate misses the target by more than that distance must go to zero. If this holds for every positive distance, the target is the probability limit of the estimator. That is what consistency means here. In our earlier causal model, consistency had a different meaning. It linked the outcome we observed to the potential outcome under the treatment actually received.

Unbiasedness: correct repeated-sample mean at a fixed sample size.

Estimator consistency: concentration near the target as sample size grows.

In causal analysis, consistency links the observed outcome to the potential outcome under the treatment received.

### 04. The law of large numbers stabilises averages

A finite absolute mean means \(E[|Y|]<\infty\). The average size of a draw, ignoring its sign, is finite.

Imagine repeatedly drawing independent zero-or-one observations with probability one half of obtaining one. The sample average need not be exactly one half, but as the number of draws grows it concentrates near one half. The law of large numbers gives conditions under which sample averages approach their population means. Independent, identically distributed observations with a finite absolute mean provide one familiar set of sufficient conditions.

Follow one simulated sequence. After ten draws, a single new observation can still move the average quite a bit. At fifty draws, a run of ones can pull it up again. By two hundred and fifty draws, each new observation carries much less weight.

A probability limit is the value an estimator concentrates near as sample size grows. Consistency means that this limit equals its target. Averages inside an omitted-variable regression may stabilize perfectly while its coefficient converges to the wrong target. To see why, we must calculate the population relationship retained by the short model. The theorem reduces sampling fluctuation. It does not delete the omitted mechanism.

Law of large numbers: sample averages approach population means under stated conditions.

Consistent estimator: concentrates near its target as the sample grows.

[Try the coin tosses](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&slide=4&v=985e255fbd7d). Follow the running share as the tosses accumulate. Try a longer sequence and compare where the share ends up.

### 05. Measure co-movement before calculating the limit

Covariance records whether centered variables tend to move together.

Variance averages the square of one variable's deviation from its mean. Covariance instead averages the product of two variables' deviations from their means. It is positive when above-average values tend to occur together, negative when they tend to move oppositely, and zero when those products balance. Zero covariance alone is weaker than independence.

In our experiment, X is A plus V. A and V are independent, each has mean zero and variance one. X therefore has variance two. Multiplying X by A and averaging gives the variance of A plus the covariance of V and A, or one plus zero. Thus the covariance of X with A is one. These facts provide the supporting slope needed to calculate omitted-variable bias before running a simulation.

\(\operatorname{Cov}(X,A)=E[(X-EX)(A-EA)]\)

\(\begin{aligned}X&=A+V\\[2pt]\operatorname{Var}(X)&=2\\[2pt]\operatorname{Cov}(X,A)&=1\end{aligned}\)

### 06. Calculate the wrong limit before simulating it

The short slope tends to one and a half.

The variance of X is two because it adds two independent variance-one components. Its covariance with ability is one. The auxiliary slope of ability on X is therefore one half. Since the direct ability coefficient in Y is one, omitted-variable bias contributes one half to the direct X coefficient of one.

The resulting short slope has probability limit 1.5. This prediction follows from the model before we inspect any simulated histogram. The controlled regression targets one under its stated assumptions. The exercise demonstrates why a known data-generating rule is valuable: we can distinguish a method's target from the random deviations around it.

\(\delta_1=\dfrac{\operatorname{Cov}(X,A)}{\operatorname{Var}(X)}=\dfrac12\)

\(\operatorname{plim}\widehat b_{\mathrm{short}}=1+\dfrac12=1.5\)

### 07. Compare repeated samples at two sizes

A histogram groups estimates into ranges. The figure uses 300 Stata samples per size. The interactive experiment draws fresh samples.

The graph uses 300 Stata-generated replications at each sample size, 100 and 1,000. Each replication draws a new sample from the same constructed population and estimates the short and controlled slopes. A replication is one repetition of the entire sampling-and-estimation process.

Start with the orange bars for samples of one hundred. Now increase the sample size to one thousand. The bars narrow around one and a half. Include ability in the same samples. The teal bars cluster around one. Return to the smaller samples. Both sets spread out, but their centers remain apart.

Select the larger sample size. Both collections should become less spread out, but they need not move toward the same centre. The short estimates concentrate near 1.5, while the controlled estimates concentrate near one. These are simulation results, not observed labour-market effects. They illustrate the specific assumptions we built into the experiment.

[Run new samples](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&slide=7&v=985e255fbd7d). Compare samples of 100 and 1,000 people. How does the spread of each slope change? Which one stays centred on the direct effect?

### 08. Read one large generated sample

A small SE can accompany substantial omitted-variable bias.

In the simulated sample of four thousand observations, the short slope is about one point five two. Its standard error is only zero point zero one four. The controlled slope is about one. Notice how precisely the short regression estimates a quantity far from the direct effect.

Do not interpret the small SE as evidence against the omitted-variable explanation. The SE concerns sampling variation under the fitted comparison. The known population model tells us the comparison targets a different value when ability is omitted. A real application needs a substantive design argument because its true coefficient is not available for this check.

**Practice:** A fair coin share has standard deviation 0.05 at 100 independent tosses. What happens at 400? Explain using the square root before applying the idea to a slope.

**Explanation:** The denominator doubles. The standard deviation halves to 0.025.

```text
. regress y x, vce(robust)

------------------------------------------------------------------------------
             |               Robust
           y | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
           x |   1.516317   .0139733   108.51   0.000     1.488921    1.543712
       _cons |   .9947365   .0194616    51.11   0.000     .9565808    1.032892
------------------------------------------------------------------------------
```

### 09. The central limit theorem describes scaled fluctuations

\(SD\) means standard deviation. \(N(0,\Omega)\) is a normal distribution with mean zero and variance \(\Omega\).

Take independent zero-or-one draws with a one-half chance of one. Their sample average has mean one half. Its standard deviation is 0.05 with a hundred draws and 0.025 with four hundred. The average stays centered at one half and its spread shrinks.

To see a stable shape, subtract one half and multiply by the square root of the number of draws. The scaled average has standard deviation 0.5. As the sample grows, its distribution approaches a normal bell shape. The central limit theorem describes this scaled distribution. The law of large numbers told us where the original average settles.

For the graph, subtract one half from each sample average. Divide that difference by the standard deviation of the average. This gives the horizontal axis in standard deviations. With four draws, we see five possible averages. With sixteen draws, the bars move closer together. At sixty-four draws, the bar areas closely follow the areas under the normal curve.

The second formula shows the analogous result for a coefficient under suitable sampling and regression assumptions. Beta hat minus beta is its estimation error. The arrow marked d means probabilities of falling below fixed cutoffs approach those of the normal limit. Omega is the variance in that limiting distribution. We still need an argument that the estimator centers on the coefficient we want.

Average of independent zero-or-one draws, each with mean 1/2: \(SD(\overline Y)=0.5/\sqrt n\)

Coefficient analogue: \(\sqrt n(\widehat\beta-\beta)\overset d\longrightarrow N(0,\Omega)\)

[Explore the sampling distribution](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&slide=9&v=985e255fbd7d). Increase the sample size with the raw share on screen. Then switch to the scaled difference and try the same sizes. What happens to the spread in each view?

### 10. Square-root sample-size gains require a comparable sampling model

Return to the simple regression of score on staffing. Substitute the population equation into the Week 2 slope formula.

Return to districts. Here X is the staffing ratio, and we fit a simple regression with an intercept. Look at the denominator of the slope formula. It is the sample average of squared staffing deviations. With independent observations from one population and finite variance, it approaches Q, the population variance of staffing. We need Q to be positive because the slope needs some staffing variation.

In the numerator, add the products of staffing deviations and population errors and divide by the square root of sample size. For the limit argument, center staffing at its population mean. If the error has zero conditional mean, the products have mean zero. With finite product variance S, the central limit theorem gives a normal limit with variance S. Replacing the population center by the sample center changes the scaled sum by a term that goes to zero: the difference between the centers goes to zero, while the square-root scaled average error has stable spread if the error variance is finite.

The ratio therefore approaches a normal distribution with variance S divided by Q squared. That is for the slope error multiplied by the square root of sample size. Divide the variance by n for the slope estimate itself. This is why four times as many comparable observations roughly halves the standard error. That improvement concerns uncertainty around the limit.

Start with a hundred observations. Double the sample to two hundred and the standard error falls to about seventy-one percent of its original size. To cut it in half, we need four hundred comparable observations.

\(\sqrt n(\widehat\beta_1-\beta_1)=\dfrac{n^{-1/2}\sum_i(X_i-\bar X)u_i}{n^{-1}\sum_i(X_i-\bar X)^2}\).

Positive denominator limit: \(Q=\operatorname{Var}(X)>0\).

With \(S=\operatorname{Var}[(X-E X)u]\), approximate slope variance is \(S/(nQ^2)\).

### 11. A restricted-model LM test asks what the omitted columns still explain

As in Week 5, the restricted model imposes the null. The Lagrange multiplier (LM) test starts with its residuals.

Suppose we want to test whether q additional regressors all have zero coefficients. These are q independent restrictions on the larger model. L M stands for Lagrange multiplier.

Start by fitting the smaller model under the null and save its residuals. Run a supporting regression of those residuals on the full set of original and added regressors, including the intercept. The question is whether the additional variables explain systematic variation left after imposing the null.

Multiply the supporting regression's R squared by the sample size. Under the null, independent sampling, a correct conditional mean, equal error variance and the required finite-moment conditions and a unique fit give an approximate chi-squared reference with q degrees of freedom. A chi-squared variable with q degrees of freedom is a sum of squares of q independent standard normal variables. With unequal error spread, use a test that represents that variance structure.

\(H_0:\gamma_1=\cdots=\gamma_q=0\) for \(q\) independent restrictions.

Fit the restricted model, then regress its residuals on all unrestricted regressors.

Conventional auxiliary statistic: \(LM=nR^2_{aux}\xrightarrow{d}\chi_q^2\).

### 12. Compare sample size and precision in the district data

Run subset_setup.do once for each draw. Keep the marked data in memory.

Run the subset setup once. It marks one hundred and five districts. Keep those data in memory and record the selected identifiers.

Fit the regression on the marked districts. We need the uncertainty around the staffing slope. Save the robust standard error for staffing before you run the next command.

Then fit the same equation on all four hundred and twenty districts. Divide the first standard error by the second. Must this ratio equal two?

Change the seed in a copy of the setup. Run that copy and repeat both fits. Check that your selected districts change while the full result stays the same. Open the technical reference only afterwards, because it restores the original draw.

regress score str el if small_sample==1, vce(robust)

scalar se105 = _se[str]

regress score str el, vce(robust)

display se105 / _se[str]

[Practice Q06.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=6&q=06.2)

**Practice:** Record the selected IDs and compare staffing variation. Fit both models below. Change the seed in a copy of the setup and repeat from the original CSV order. Check the IDs change and the full fit stays fixed. Consult the technical reference last.

### 13. Compare sample size and precision in the district data: explanation

The square-root rule is a benchmark. A different sample can also change the estimated spread.

First compare the sample sizes. We used 105 districts in the fixed random subset and all 420 in the larger fit. That is four times as many observations.

In the sample of one hundred and five districts, the slope is about minus zero point one eight. Its robust standard error is about zero point six nine. For all four hundred and twenty districts, the slope is about minus one point one zero and the standard error is about zero point four three. Put the standard error from the smaller sample on top. Divide it by the standard error from the full sample. Using the unrounded values gives a ratio of about one point five nine.

The square-root calculation suggests a ratio near two when information per observation is comparable. This one realised subset has its own staffing distribution and residuals, so its ratio need not be exactly two. Report the estimates and sample composition together, and use the design argument to assess their causal meaning.

Standard error in 105 districts
\(0.689649\)

Standard error in 420 districts
\(0.432847\)

Ratio of standard errors
\(\frac{0.689649}{0.432847}\approx 1.59\)

The ratio need not equal two. Staffing variation and the residuals differ across the two samples.

## Appendix

Further examples, practice and technical derivations for study after the core lesson.

### 14. Two simple estimators separate bias from concentration

The two properties answer different repeated-sample questions.

Suppose Y observations are independent draws with mean mu and a positive finite variance. Estimating mu using only the first observation is unbiased, because that observation has mean mu. But collecting more unused observations does not make this estimator concentrate near mu. Its distribution stays unchanged. It is not consistent when the population has positive variance.

Now use the sample mean plus one divided by n. Its repeated-sample mean is mu plus one divided by n, so it is biased at every finite n. Under a law of large numbers, a result giving conditions for sample averages to approach population averages, the sample mean converges to mu and the added term vanishes, making the estimator consistent. These examples explain why neither finite-sample unbiasedness nor a small standard error alone settles the large-sample question.

\(\begin{aligned}\widehat\mu_n&=Y_1\\[2pt]E[\widehat\mu_n]&=\mu\\[2pt]\operatorname{Var}(\widehat\mu_n)&=\sigma^2>0\end{aligned}\)

\(\widetilde\mu_n=\overline Y_n+1/n\): bias \(=1/n\), but \(\widetilde\mu_n\xrightarrow{p}\mu\).

### 15. More data, wrong limit

Place the target and the limiting value on a number line. Which gap remains as the sample grows?

Put one on the number line as the causal target. Suppose the estimator converges in probability to one point four. Is it consistent for our target? How far away is the limit? Think about whether this information alone gives you the average estimate over repeated samples.

[Practice Q06.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=6&q=06.1)

**Practice:** An estimator converges in probability to 1.4. Is it consistent for the causal target of 1? Find the limiting gap. Can we infer its expected bias from that limit alone?

### 16. More data, wrong limit: explanation

More observations can narrow the spread around the wrong target.

The estimates crowd around one point four. The limit exceeds the target by four tenths, so this estimator is inconsistent for one. Bias asks a different question. It compares the expected estimate at a given sample size with the target. A probability limit alone cannot tell us that expectation.

Causal target
\(\beta=1\)

Limit of the estimator
\(\operatorname{plim}\widehat\beta=1.4\)

Persistent gap
\(1.4-1=0.4\)

Inconsistent for 1. Expected bias requires the sampling expectation at a given sample size.

### 17. The OLS large-sample argument separates a stable denominator from random scores

Here a score is the column of products \(x_i u_i\). The scalar variance calculation now extends to several coefficients.

Let x i be the list of regressors for observation i, including the intercept, written as a column. In Q, each entry averages a product of two regressor entries. For example, the staffing and income entry is the average of staffing times income. Q is a second-moment matrix. Its entries use the original values. A covariance matrix would first subtract their means. Assume independent observations from one population, invertible Q, zero average regressor-error products and the finite moments needed for the two limit results.

The scaled O L S estimation error has two parts. The inverse sample second-moment matrix approaches Q inverse. The sum of regressor-error products divided by square root n approaches a normal distribution with covariance S. Here S averages the outer product of a regressor-error column with itself, meaning one product for each pair of entries. The regressor-error column has mean zero under the moment assumption, so S is its covariance.

The asymptotic covariance of the scaled estimator is Q inverse, times S, times Q inverse. Asymptotic describes what happens as the sample grows. Dividing this matrix by n gives the large-sample covariance approximation for the original coefficient estimates.

\(\begin{aligned}Q&=E[x_i x_i^{\prime}]\\[2pt]E[x_i u_i]&=0\\[2pt]S&=E[u_i^2 x_i x_i^{\prime}]\end{aligned}\)

\(\sqrt n(\widehat\beta-\beta)=[n^{-1}\sum_ix_ix_i^{\prime}]^{-1}n^{-1/2}\sum_ix_iu_i\).

\(\begin{aligned}\sqrt n(\widehat\beta-\beta)&\xrightarrow{d}N(0,Q^{-1}SQ^{-1})\\[2pt]\operatorname{Var}(\widehat\beta)&\approx\dfrac{Q^{-1}SQ^{-1}}{n}\end{aligned}\)

### 18. Count the restrictions before choosing an LM reference

Count how many independent restrictions the test imposes.

A conventional homoskedastic LM exercise has n=500, auxiliary R squared 0.012 and two excluded-coefficient restrictions. Calculate the statistic and compare it with the 5% chi-squared critical value 5.991 for two degrees of freedom. Would a three-degree-of-freedom critical value answer the stated question?

**Practice:** A conventional homoskedastic LM exercise has n=500, auxiliary R squared 0.012000 and two excluded-coefficient restrictions. Calculate the statistic and compare it with the 5% chi-squared critical value 5.991 for two degrees of freedom. Would a three-degree-of-freedom critical value answer the stated question? Treat the supplied value as exact. Could rounding it to three decimals hide a different decision?

### 19. Count the restrictions before choosing an LM reference: explanation

\(LM=500\times0.012=6\). Two restrictions give the 5% cutoff of 5.991.

Take the supplied R squared as exact. Five hundred times zero point zero one two equals six. With two independent restrictions, the five percent cutoff is just below six, so we narrowly reject. A third degree of freedom would change the question.

What if the software printed only three decimals? A displayed value of zero point zero one two could mean a statistic anywhere from about five point seven five to six point two five. Use the unrounded result before making a decision.

The LM statistic is \(500\times 0.012=6\). With \(q=2\) restrictions, the 5% cutoff is \(5.991\). Six is just above the cutoff, so we reject under the stated assumptions. Compare unrounded values when a result is this close.

A value printed as 0.012 can give an LM statistic from about 5.75 to 6.25. Use the unrounded value.

## Worked example · Can more data fix the wrong slope?

A simulation sets the causal return to schooling at 1. Omitted ability adds 0.5 to the limiting slope, the value estimates approach as samples grow.

Where will repeated estimates cluster as the sample grows?

More observations make the estimates cluster closer together. If ability is missing from the model, that cluster can still be centered on the wrong value.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&slide=6&v=985e255fbd7d&study=0d990f4ed824#example)
