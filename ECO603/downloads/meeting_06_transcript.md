# 06. OLS asymptotics

Decide whether collecting more data would solve the problem in an estimate.

## Full class

### 01. Can a larger dataset rescue a biased design?

A simulation generates artificial samples under rules we choose. A consistent estimator gets close to its target as samples grow.

Asymptotics studies what happens to statistical procedures as sample size grows. Large administrative datasets often produce small SEs. That is useful when the comparison estimates the intended effect, but it can make a flawed comparison look very convincing. Today we will construct data where the true coefficient is known and observe what increases in sample size actually do.

The simulation distinguishes a short regression omitting ability from a longer regression that includes it. The true direct X coefficient is one. The short slope approaches one and a half in this constructed population. Watching the distributions narrow around different values makes consistency and bias visible before we return to imperfect real-world records.

### 02. What is getting larger?

A researcher draws 50 workers and estimates a schooling slope. A second researcher draws 5,000 workers from the same population.

For each sample size imagine repeating the draw 1,000 times.

Which number measures the information in one study? Which makes a simulation histogram smoother?

**Solution**

The number of workers per draw determines the sample size. More repeated draws reveal the sampling distribution more clearly but add no observations to any single estimate.

### 03. Define the simulation as an economic thought experiment

\(A\) is ability, \(V\) is the other input to \(X\), and \(U\) is unexplained outcome noise.

Let ability and a second noise term be independent standard-normal variables. Define X as ability plus that noise. Define Y as one plus X plus ability plus an independent outcome error. A standard-normal variable has mean zero and variance one. The normal shape is a convenient teaching choice, not a claim about real ability.

Ability affects Y directly and is related to X. The constructed model therefore gives a clear omitted-variable problem. Because we choose the population, we can compare estimates with its known coefficients. In real research we do not have that advantage, which is why simulations support understanding rather than prove a real design valid.

\(X=A+V\)

\(Y=1+X+A+U\)

\(A,V,U\) independent, with mean zero and variance one

### 04. Unbiasedness and consistency ask different questions

Unbiasedness concerns the average estimate at a given sample size. Consistency concerns its limit.

Imagine repeating a study with a hundred observations. If the average of those estimates equals the target, the estimator is unbiased at that sample size. Now try larger and larger samples. If the estimates gather around the target, the estimator is consistent. A method can start with some bias and still converge to the right value. The short regression in our simulation will illustrate the opposite problem: the estimates can gather tightly around the wrong value.

Pick a small distance from the target. As the sample grows, the probability that the estimate misses the target by more than that distance must go to zero. If this holds for every positive distance, the target is the probability limit of the estimator. That is what consistency means here. In our earlier causal model, consistency had a different meaning. It linked the outcome we observed to the potential outcome under the treatment actually received.

Unbiasedness: correct repeated-sample mean at a fixed sample size.

Estimator consistency: concentration near the target as sample size grows.

In causal analysis, consistency links the observed outcome to the potential outcome under the treatment received.

### 05. Put a tolerance around the target

Suppose the target slope is 1 and a difference of 0.1 matters to a policy maker.

Count how often the estimate falls below 0.9 or above 1.1 as sample size grows.

What does consistency require for an even tighter tolerance?

**Solution**

For every fixed \(\epsilon>0\), the probability \(P(\lvert\widehat b_n-1\rvert>\epsilon)\) must tend to zero. The definition does not require every larger draw to be closer.

### 06. Can an estimator be right on average forever?

A fair coin pays either 0 or 2 with equal probability. Record the first payment and ignore every later draw.

Its expected value is 1, the population mean.

For 10 draws and for a million draws, find the probability of missing the mean by more than 0.5.

**Solution**

The probability is one at either size. This unbiased rule never learns from later observations.

### 07. The law of large numbers stabilises averages

A finite absolute mean means \(E[|Y|]<\infty\). The average size of a draw, ignoring its sign, is finite.

Imagine repeatedly drawing independent zero-or-one observations with probability one half of obtaining one. The sample average need not be exactly one half, but as the number of draws grows it concentrates near one half. The law of large numbers gives conditions under which sample averages approach their population means. Independent, identically distributed observations with a finite absolute mean provide one familiar set of sufficient conditions.

Follow one simulated sequence. After ten draws, a single new observation can still move the average quite a bit. At fifty draws, a run of ones can pull it up again. By two hundred and fifty draws, each new observation carries much less weight.

A probability limit is the value an estimator concentrates near as sample size grows. Consistency means that this limit equals its target. Averages inside an omitted-variable regression may stabilize perfectly while its coefficient converges to the wrong target. To see why, we must calculate the population relationship retained by the short model. The theorem reduces sampling fluctuation. It does not delete the omitted mechanism.

Law of large numbers: sample averages approach population means under stated conditions.

Consistent estimator: concentrates near its target as the sample grows.

[Try the coin tosses](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&mode=class&page=7&v=04f661a89d85). Follow the running share as the tosses accumulate. Try a longer sequence and compare where the share ends up.

### 08. Can a biased rule converge to the target?

Use the same independent coin payments. Take their average and add \(1/n\).

At \(n=10\) the bias is 0.1. At \(n=1000\) it is 0.001.

Explain what happens to both the average and the added amount.

Draws | 10 | 100 | 1000
--- | --- | --- | ---
Bias | 0.1 | ? | 0.001
Variance of mean | ? | ? | ?

**Solution**

Draws | 10 | 100 | 1000
--- | --- | --- | ---
Bias | 0.1 | 0.01 | 0.001
Variance of mean | 0.1 | 0.01 | 0.001

The law of large numbers brings the average close to 1 with high probability. The added amount tends to zero, so the sum is consistent despite its finite-sample bias.

### 09. Two simple estimators separate bias from concentration

The two properties answer different repeated-sample questions.

Suppose Y observations are independent draws with mean mu and a positive finite variance. Estimating mu using only the first observation is unbiased, because that observation has mean mu. But collecting more unused observations does not make this estimator concentrate near mu. Its distribution stays unchanged. It is not consistent when the population has positive variance.

Now use the sample mean plus one divided by n. Its repeated-sample mean is mu plus one divided by n, so it is biased at every finite n. Under a law of large numbers, a result giving conditions for sample averages to approach population averages, the sample mean converges to mu and the added term vanishes, making the estimator consistent. These examples explain why neither finite-sample unbiasedness nor a small standard error alone settles the large-sample question.

\(\begin{aligned}\widehat\mu_n&=Y_1\\[2pt]E[\widehat\mu_n]&=\mu\\[2pt]\operatorname{Var}(\widehat\mu_n)&=\sigma^2>0\end{aligned}\)

\(\widetilde\mu_n=\overline Y_n+1/n\): bias \(=1/n\), but \(\widetilde\mu_n\xrightarrow{p}\mu\).

### 10. Measure co-movement before calculating the limit

Covariance records whether centered variables tend to move together.

Variance averages the square of one variable's deviation from its mean. Covariance instead averages the product of two variables' deviations from their means. It is positive when above-average values tend to occur together, negative when they tend to move oppositely, and zero when those products balance. Zero covariance alone is weaker than independence.

In our experiment, X is A plus V. A and V are independent, each has mean zero and variance one. X therefore has variance two. Multiplying X by A and averaging gives the variance of A plus the covariance of V and A, or one plus zero. Thus the covariance of X with A is one. These facts provide the supporting slope needed to calculate omitted-variable bias before running a simulation.

\(\operatorname{Cov}(X,A)=E[(X-EX)(A-EA)]\)

\(\begin{aligned}X&=A+V\\[2pt]\operatorname{Var}(X)&=2\\[2pt]\operatorname{Cov}(X,A)&=1\end{aligned}\)

### 11. Write the estimation error as a ratio

Take a random sample from \(Y_i=a+bX_i+u_i\) with an intercept. Assume finite second moments and positive input variance.

Insert the equation for \(Y_i\) into the simple slope. The centred inputs sum to zero.

Cancel the intercept and divide numerator and denominator by \(n\).

**Solution**

\(\widehat b-b=\dfrac{n^{-1}\sum_i(X_i-\bar X)u_i}{n^{-1}\sum_i(X_i-\bar X)^2}\). The denominator measures variation available to identify a slope.

### 12. Follow the numerator to its limit

Expand the numerator as \(\overline{Xu}-\bar X\bar u\). A bar means an average over the sample.

Apply the law of large numbers separately to the product and the two factors.

Why would replacing the mean of products by the product of means be a mistake?

**Solution**

The limit is \(E[Xu]-E[X]E[u]=\operatorname{Cov}(X,u)\). It vanishes under zero covariance. A large sample cannot force this population covariance to vanish.

### 13. When is division safe?

The denominator equals \(\overline{X^2}-\bar X^2\). Its limit is \(\operatorname{Var}(X)>0\).

When two quantities settle near fixed numbers and the divisor stays away from zero, their ratio settles near the ratio of those numbers.

What is the limit of the fitted slope?

**Solution**

\(\operatorname{plim}\widehat b=b+\operatorname{Cov}(X,u)/\operatorname{Var}(X)\). Here the probability limit is the number that eventually attracts the estimates.

### 14. Calculate the wrong limit before simulating it

The short slope tends to one and a half.

The variance of X is two because it adds two independent variance-one components. Its covariance with ability is one. The auxiliary slope of ability on X is therefore one half. Since the direct ability coefficient in Y is one, omitted-variable bias contributes one half to the direct X coefficient of one.

The resulting short slope has probability limit 1.5. This prediction follows from the model before we inspect any simulated histogram. The controlled regression targets one under its stated assumptions. The exercise demonstrates why a known data-generating rule is valuable: we can distinguish a method's target from the random deviations around it.

\(\delta_1=\dfrac{\operatorname{Cov}(X,A)}{\operatorname{Var}(X)}=\dfrac12\)

\(\operatorname{plim}\widehat b_{\mathrm{short}}=1+\dfrac12=1.5\)

### 15. Which component changes the limit?

Return to \(X=A+V\) and \(Y=1+X+A+U\) with independent inputs. Keep the variance of ability \(A\) at 1.

Increase the variance of \(V\) from 1 to 3. Ability still enters both equations.

Recompute the covariance, denominator and limiting slope.

**Solution**

The covariance of \(X\) with \(A+U\) remains 1. The input variance becomes 4. The short slope now tends to \(1+1/4=1.25\). A different source of input variation changes the limit.

### 16. Compare repeated samples at two sizes

A histogram groups estimates into ranges. The figure uses 300 Stata samples per size. The interactive experiment draws fresh samples.

The graph uses 300 Stata-generated replications at each sample size, 100 and 1,000. Each replication draws a new sample from the same constructed population and estimates the short and controlled slopes. A replication is one repetition of the entire sampling-and-estimation process.

Start with the orange bars for samples of one hundred. Now increase the sample size to one thousand. The bars narrow around one and a half. Include ability in the same samples. The teal bars cluster around one. Return to the smaller samples. Both sets spread out, but their centers remain apart.

Select the larger sample size. Both collections should become less spread out, but they need not move toward the same centre. The short estimates concentrate near 1.5, while the controlled estimates concentrate near one. These are simulation results, not observed labour-market effects. They illustrate the specific assumptions we built into the experiment.

[Run new samples](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&mode=class&page=16&v=04f661a89d85). Compare samples of 100 and 1,000 people. How does the spread of each slope change? Which one stays centred on the direct effect?

### 17. More data, wrong limit

Place the target and the limiting value on a number line. Which gap remains as the sample grows?

Put one on the number line as the causal target. Suppose the estimator converges in probability to one point four. Is it consistent for our target? How far away is the limit? Think about whether this information alone gives you the average estimate over repeated samples.

[Practice Q06.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=6&q=06.1)

**Practice:** An estimator converges in probability to 1.4. Is it consistent for the causal target of 1? Find the limiting gap. Can we infer its expected bias from that limit alone?

### 18. More data, wrong limit: explanation

More observations can narrow the spread around the wrong target.

The estimates crowd around one point four. The limit exceeds the target by four tenths, so this estimator is inconsistent for one. Bias asks a different question. It compares the expected estimate at a given sample size with the target. A probability limit alone cannot tell us that expectation.

Causal target
\(\beta=1\)

Limit of the estimator
\(\operatorname{plim}\widehat\beta=1.4\)

Persistent gap
\(1.4-1=0.4\)

Inconsistent for 1. Expected bias requires the sampling expectation at a given sample size.

### 19. Can price rise on days when more meals are sold?

Suppose customers choose fewer meals at higher prices, holding their desire to eat out fixed.

A busy restaurant raises its price on days when more people want a table.

We may see more meals sold at higher prices, even if each customer would buy less after a price increase.

More days of data can measure that positive relationship very precisely.

A demand increase raises the market price.

More meals may sell at that higher price.

Many days can reveal a precise positive association even with downward-sloping demand.

### 20. Solve for the price that clears the market

Consider demand \(Q=12-P+d\) and supply \(Q=2+P+s\). The shocks \(d\) and \(s\) are independent with mean zero.

At the market price the quantities demanded and supplied agree.

Equate the two expressions and isolate the price \(P\).

**Solution**

\(P=5+(d-s)/2\). The demand shock is part of the price. A regression of quantity on price generally cannot isolate the demand slope.

### 21. Which slope will the market data reveal?

Let the variances of \(d\) and \(s\) be 3 and 1. Sample independent days from this market.

The price variance is \((3+1)/4=1\). The covariance of price with the demand shock is \(3/2\).

Use the ratio formula with the demand slope of \(-1\).

**Solution**

The fitted slope tends to \(-1+1.5/1=0.5\). A supply shift unrelated to demand would give a different source of price variation.

### 22. Read one large generated sample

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

### 23. What happens if schooling is reported with error?

True schooling is \(X\). Recorded schooling is \(W=X+v\). The outcome is \(Y=a+bX+u\).

Assume \(v\) has mean zero and is independent of \(X\) and \(u\). Also assume \(\operatorname{Cov}(X,u)=0\).

Compare the covariance of \(W\) with \(Y\) and the variance of \(W\).

**Solution**

The covariance is \(b\operatorname{Var}(X)\). The variance is \(\operatorname{Var}(X)+\operatorname{Var}(v)\). Noise enlarges only the denominator in this simple model.

### 24. Does the direction depend on the sign?

Let true schooling variance be 4 and reporting variance 1. The multiplier on the true slope is \(4/5\).

Try slopes of \(+10\) and \(-10\).

Describe both movements with the same phrase.

**Solution**

The probability limits are 8 and \(-8\). Both shrink toward zero. This is attenuation. Other measurement mechanisms or additional regressors may change the conclusion.

### 25. The central limit theorem describes scaled fluctuations

\(SD\) means standard deviation. \(N(0,\Omega)\) is a normal distribution with mean zero and variance \(\Omega\).

Take independent zero-or-one draws with a one-half chance of one. Their sample average has mean one half. Its standard deviation is 0.05 with a hundred draws and 0.025 with four hundred. The average stays centered at one half and its spread shrinks.

To see a stable shape, subtract one half and multiply by the square root of the number of draws. The scaled average has standard deviation 0.5. As the sample grows, its distribution approaches a normal bell shape. The central limit theorem describes this scaled distribution. The law of large numbers told us where the original average settles.

For the graph, subtract one half from each sample average. Divide that difference by the standard deviation of the average. This gives the horizontal axis in standard deviations. With four draws, we see five possible averages. With sixteen draws, the bars move closer together. At sixty-four draws, the bar areas closely follow the areas under the normal curve.

The second formula shows the analogous result for a coefficient under suitable sampling and regression assumptions. Beta hat minus beta is its estimation error. The arrow marked d means probabilities of falling below fixed cutoffs approach those of the normal limit. Omega is the variance in that limiting distribution. We still need an argument that the estimator centers on the coefficient we want.

Average of independent zero-or-one draws, each with mean 1/2: \(SD(\overline Y)=0.5/\sqrt n\)

Coefficient analogue: \(\sqrt n(\widehat\beta-\beta)\overset d\longrightarrow N(0,\Omega)\)

[Explore the sampling distribution](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&mode=class&page=25&v=04f661a89d85). Increase the sample size with the raw share on screen. Then switch to the scaled difference and try the same sizes. What happens to the spread in each view?

### 26. Why multiply by the square root of sample size?

For independent observations with mean \(\mu\) and variance \(\sigma^2\), the sample mean has variance \(\sigma^2/n\).

Subtract \(\mu\), then multiply by \(\sqrt n\).

Compute the variance again. What has scaling achieved?

**Solution**

The scaled error has variance \(n(\sigma^2/n)=\sigma^2\). We can study a stable shape even as the unscaled errors concentrate around zero.

### 27. Which average matters for a slope?

Write \(\mu_X=E[X]\). Under zero conditional mean, the product \(g_i=(X_i-\mu_X)u_i\) averages to zero in the population.

Assume independent identical draws, finite positive product variance and positive finite input variance.

Why can we use the product in a large-sample argument even though the sample slope uses \(\bar X\)?

**Solution**

The difference between the two numerators is \((\mu_X-\bar X)\bar u\). Both factors shrink at the usual square-root rate. Their product becomes negligible even after multiplying by \(\sqrt n\).

### 28. How does input variation enter the limiting spread?

The scaled product average has limiting normal variance \(\operatorname{Var}(g_i)\). The denominator settles near \(V=\operatorname{Var}(X)\).

Dividing a variable by \(V\) divides its variance by \(V^2\).

Under constant conditional error variance \(\sigma^2\), simplify the result.

**Solution**

Then \(\operatorname{Var}(g_i)=V\sigma^2\). The limiting normal distribution has variance \(\sigma^2/V\). The approximate variance of the unscaled slope is \(\sigma^2/(nV)\).

### 29. Square-root sample-size gains require a comparable sampling model

Return to the simple regression of score on staffing. Substitute the population equation into the Week 2 slope formula.

Return to districts. Here X is the staffing ratio, and we fit a simple regression with an intercept. Look at the denominator of the slope formula. It is the sample average of squared staffing deviations. With independent observations from one population and finite variance, it approaches Q, the population variance of staffing. We need Q to be positive because the slope needs some staffing variation.

In the numerator, add the products of staffing deviations and population errors and divide by the square root of sample size. For the limit argument, center staffing at its population mean. If the error has zero conditional mean, the products have mean zero. With finite product variance S, the central limit theorem gives a normal limit with variance S. Replacing the population center by the sample center changes the scaled sum by a term that goes to zero: the difference between the centers goes to zero, while the square-root scaled average error has stable spread if the error variance is finite.

The ratio therefore approaches a normal distribution with variance S divided by Q squared. That is for the slope error multiplied by the square root of sample size. Divide the variance by n for the slope estimate itself. This is why four times as many comparable observations roughly halves the standard error. That improvement concerns uncertainty around the limit.

Start with a hundred observations. Double the sample to two hundred and the standard error falls to about seventy-one percent of its original size. To cut it in half, we need four hundred comparable observations.

\(\sqrt n(\widehat\beta_1-\beta_1)=\dfrac{n^{-1/2}\sum_i(X_i-\bar X)u_i}{n^{-1}\sum_i(X_i-\bar X)^2}\).

Positive denominator limit: \(Q=\operatorname{Var}(X)>0\).

With \(S=\operatorname{Var}[(X-E X)u]\), approximate slope variance is \(S/(nQ^2)\).

### 30. How much data would halve uncertainty?

An estimate based on 400 comparable independent observations has a standard error of 0.12.

Assume the same population and the same information per observation.

Predict the standard error with 800 observations. How many would give 0.06?

Sample size | 400 | 800 | 1600
--- | --- | --- | ---
Standard error | 0.12 | ? | ?

**Solution**

Sample size | 400 | 800 | 1600
--- | --- | --- | ---
Standard error | 0.12 | 0.085 | 0.06

At 800 it is about \(0.12/\sqrt2=0.085\). Halving it requires four times as many observations, or 1,600.

### 31. Can a smaller standard error make a conclusion worse?

Suppose a slope tends to 1.5 while the policy effect is 1. Use an estimate of 1.5 for illustration.

Form approximate 95 percent intervals using standard errors of 0.3 and 0.03.

Which interval contains 1? Which parameter is the calculation designed to cover?

**Solution**

The intervals are about \([0.912,2.088]\) and \([1.441,1.559]\). Valid inference around the short regression slope can exclude the policy effect.

### 32. Why estimate an interval around a random estimate?

Suppose a slope estimate is 0.24 with a valid large-sample standard error of 0.10.

Test a two-sided null of 0.05 using a standard normal approximation.

Check the decision again by constructing the interval.

**Solution**

The statistic is \((0.24-0.05)/0.10=1.9\). The interval \([0.044,0.436]\) includes 0.05. Both procedures give the same five percent decision.

### 33. A restricted-model LM test asks what the omitted columns still explain

As in Week 5, the restricted model imposes the null. The Lagrange multiplier (LM) test starts with its residuals.

Suppose we want to test whether q additional regressors all have zero coefficients. These are q independent restrictions on the larger model. L M stands for Lagrange multiplier.

Start by fitting the smaller model under the null and save its residuals. Run a supporting regression of those residuals on the full set of original and added regressors, including the intercept. The question is whether the additional variables explain systematic variation left after imposing the null.

Multiply the supporting regression's R squared by the sample size. Under the null, independent sampling, a correct conditional mean, equal error variance and the required finite-moment conditions and a unique fit give an approximate chi-squared reference with q degrees of freedom. A chi-squared variable with q degrees of freedom is a sum of squares of q independent standard normal variables. With unequal error spread, use a test that represents that variance structure.

\(H_0:\gamma_1=\cdots=\gamma_q=0\) for \(q\) independent restrictions.

Fit the restricted model, then regress its residuals on all unrestricted regressors.

Conventional auxiliary statistic: \(LM=nR^2_{aux}\xrightarrow{d}\chi_q^2\).

### 34. What does the restricted fit leave behind?

A wage regression includes schooling. We want to test whether experience and its square both have zero coefficients.

Fit the model with just an intercept and schooling. Save its residuals on the common sample.

Why can a regression of those residuals on schooling alone teach us nothing new?

**Solution**

Least squares already made the residuals orthogonal to the constant and schooling. Include both proposed terms alongside the original columns to check what remains predictable.

### 35. Why count restrictions instead of columns?

The auxiliary regression contains a constant, schooling, experience and experience squared.

Suppose the usual independent, homoskedastic null model holds, with sufficient variation and finite moments.

Count the free slopes in the larger model and the restrictions in the null.

**Solution**

There are three slopes but only two excluded terms. The conventional large-sample reference uses two degrees of freedom.

### 36. Count the restrictions before choosing an LM reference

Count how many independent restrictions the test imposes.

A conventional homoskedastic LM exercise has n=500, auxiliary R squared 0.012 and two excluded-coefficient restrictions. Calculate the statistic and compare it with the 5% chi-squared critical value 5.991 for two degrees of freedom. Would a three-degree-of-freedom critical value answer the stated question?

**Practice:** A conventional homoskedastic LM exercise has n=500, auxiliary R squared 0.012000 and two excluded-coefficient restrictions. Calculate the statistic and compare it with the 5% chi-squared critical value 5.991 for two degrees of freedom. Would a three-degree-of-freedom critical value answer the stated question? Treat the supplied value as exact. Could rounding it to three decimals hide a different decision?

### 37. Count the restrictions before choosing an LM reference: explanation

\(LM=500\times0.012=6\). Two restrictions give the 5% cutoff of 5.991.

Take the supplied R squared as exact. Five hundred times zero point zero one two equals six. With two independent restrictions, the five percent cutoff is just below six, so we narrowly reject. A third degree of freedom would change the question.

What if the software printed only three decimals? A displayed value of zero point zero one two could mean a statistic anywhere from about five point seven five to six point two five. Use the unrounded result before making a decision.

The LM statistic is \(500\times 0.012=6\). With \(q=2\) restrictions, the 5% cutoff is \(5.991\). Six is just above the cutoff, so we reject under the stated assumptions. Compare unrounded values when a result is this close.

A value printed as 0.012 can give an LM statistic from about 5.75 to 6.25. Use the unrounded value.

### 38. Could two identical printouts imply opposite decisions?

For 500 observations compare auxiliary fit shares 0.01190 and 0.01210. Both display as 0.012 to three decimal places.

Compute \(nR^2\) using the extra digits.

Use the two-restriction cutoff 5.991. Which result rejects?

Auxiliary fit share | Full value | Statistic | Decision
--- | --- | --- | ---
0.012 | 0.01190 | ? | ?
0.012 | 0.01210 | ? | ?

**Solution**

Auxiliary fit share | Full value | Statistic | Decision
--- | --- | --- | ---
0.012 | 0.01190 | 5.95 | Do not reject
0.012 | 0.01210 | 6.05 | Reject

The statistics are 5.95 and 6.05. Only the second rejects. Save the full-precision statistic when writing a reproducible decision.

### 39. Which test starts with which model?

A report tests whether three added terms belong in the model. The limited model is easy to fit.

A Wald test measures how far the larger model’s coefficients lie from their restrictions. The LM test starts with the restricted fit.

When would you expect similar conclusions, and when would you check the assumptions again?

**Solution**

Under regular conditions and the same valid covariance assumptions they have the same large-sample null reference after scaling. Small samples or unequal error variances can change the comparison.

### 40. Compare sample size and precision in the district data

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

### 41. Compare sample size and precision in the district data: explanation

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

### 42. Design a simulation that could disprove your intuition

Keep the slope in the ability model equal to one. Compare a design with ability in both equations to one with \(X=V\).

At each sample size record the average slope and the fraction within 0.1 of one.

Predict both statistics before simulating. What would a small spread fail to establish?

**Solution**

With the shared ability component the estimates cluster near 1.5. With \(X=V\) they cluster near 1. A small spread establishes repeatability under the design, even around a wrong target.

## Appendix

Further examples, practice and technical derivations for study after class.

### 43. The OLS large-sample argument separates a stable denominator from random scores

Here a score is the column of products \(x_i u_i\). The scalar variance calculation now extends to several coefficients.

Let x i be the list of regressors for observation i, including the intercept, written as a column. In Q, each entry averages a product of two regressor entries. For example, the staffing and income entry is the average of staffing times income. Q is a second-moment matrix. Its entries use the original values. A covariance matrix would first subtract their means. Assume independent observations from one population, invertible Q, zero average regressor-error products and the finite moments needed for the two limit results.

The scaled O L S estimation error has two parts. The inverse sample second-moment matrix approaches Q inverse. The sum of regressor-error products divided by square root n approaches a normal distribution with covariance S. Here S averages the outer product of a regressor-error column with itself, meaning one product for each pair of entries. The regressor-error column has mean zero under the moment assumption, so S is its covariance.

The asymptotic covariance of the scaled estimator is Q inverse, times S, times Q inverse. Asymptotic describes what happens as the sample grows. Dividing this matrix by n gives the large-sample covariance approximation for the original coefficient estimates.

\(\begin{aligned}Q&=E[x_i x_i^{\prime}]\\[2pt]E[x_i u_i]&=0\\[2pt]S&=E[u_i^2 x_i x_i^{\prime}]\end{aligned}\)

\(\sqrt n(\widehat\beta-\beta)=[n^{-1}\sum_ix_ix_i^{\prime}]^{-1}n^{-1/2}\sum_ix_iu_i\).

\(\begin{aligned}\sqrt n(\widehat\beta-\beta)&\xrightarrow{d}N(0,Q^{-1}SQ^{-1})\\[2pt]\operatorname{Var}(\widehat\beta)&\approx\dfrac{Q^{-1}SQ^{-1}}{n}\end{aligned}\)

## Worked example · Can more data fix the wrong slope?

A simulation sets the causal return to schooling at 1. Omitted ability adds 0.5 to the limiting slope, the value estimates approach as samples grow.

Where will repeated estimates cluster as the sample grows?

More observations make the estimates cluster closer together. If ability is missing from the model, that cluster can still be centered on the wrong value.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&slide=6&v=04f661a89d85&study=d4982f7d7137#example)
