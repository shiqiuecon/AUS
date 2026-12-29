# 06. OLS asymptotics

Decide whether collecting more data would solve the problem in an estimate.

## Full class

### 01. Can a larger dataset rescue a biased design?

> **Week 5**  A small standard error gave us a narrow interval. Would we still trust it if the comparison were biased?  
> **Next**  How does a larger sample differ from more simulation runs?  

A narrow interval looked persuasive last week. Could the interval get narrower while missing the effect of schooling? Each bar counts estimates in a range. Asymptotics studies what happens as the sample size grows.

Asymptotics studies what happens to statistical procedures as sample size grows. Large administrative datasets often produce small SEs. That is useful when the comparison estimates the intended effect, but it can make a flawed comparison look very convincing. Today we will construct data where the true coefficient is known and observe what increases in sample size actually do.

The simulation distinguishes a short regression omitting ability from a longer regression that includes it. The true direct X coefficient is one. The short slope approaches one and a half in this constructed population. Watching the distributions narrow around different values makes consistency and bias visible before we return to imperfect real-world records.

### 02. What is getting larger?

> **Previous**  A tighter cluster of slopes can still miss the effect of schooling.  
> **Next**  Why might schooling and earnings move together even without a payoff?  

A researcher draws 50 workers and estimates a schooling slope. A second researcher draws 5,000 workers from the same population.

For each sample size imagine repeating the draw 1,000 times.

Which number measures the information in one study? Which makes a simulation histogram smoother?

**Solution**

The number of workers per draw determines the sample size. More repeated draws reveal the sampling distribution more clearly but add no observations to any single estimate.

### 03. Define the simulation as an economic thought experiment

> **Previous**  More runs show how the estimate varies at a given sample size.  
> **Next**  How does being right on average differ from getting close in large samples?  

Use a simulated schooling measure \(X\) and earnings measure \(Y\), both in illustrative units. A negative schooling value means below the reference level. Can we recover the effect we put in?

Imagine we could set the rules for how schooling and earnings are generated. Ability affects both. Another influence changes schooling alone, and a third changes earnings alone. The letters A, V and U stand for those three influences. We draw them independently from a bell shaped distribution with mean zero and variance one. In this example, one extra unit of schooling raises earnings by one unit if we keep ability and the other influences fixed. We know the answer because we built the example. What will a regression that leaves ability out find?

Ability \(A\) and a separate influence \(V\) determine schooling. \(X=A+V\).

Earnings also depend on ability and a new shock \(U\). We set \(Y=1+X+A+U\).

We draw \(A,V,U\) independently from standard normal distributions, each with mean zero and variance one.

Raise schooling by one unit, keeping the other inputs fixed. Earnings rise by one. That is the target slope.

**Practice:** Why might workers with more schooling earn more even beyond that one-unit change?

**Explanation:** In this example higher ability raises both schooling and earnings. A simple slope can pick up both paths.

### 04. Unbiasedness and consistency ask different questions

> **Previous**  Ability contributes to both schooling and earnings in this model.  
> **Next**  What would count as getting close to a true slope of one?  

Unbiasedness concerns the average estimate at a given sample size. Consistency concerns its limit.

Imagine repeating a study with a hundred observations. If the average of those estimates equals the target, the estimator is unbiased at that sample size. Now try larger and larger samples. If the estimates gather around the target, the estimator is consistent. A method can start with some bias and still converge to the right value. The short regression in our simulation will illustrate the opposite problem: the estimates can gather tightly around the wrong value.

Pick a small distance from the target. As the sample grows, the probability that the estimate misses the target by more than that distance must go to zero. If this holds for every positive distance, the target is the probability limit of the estimator. That is what consistency means here. In our earlier causal model, consistency had a different meaning. It linked the outcome we observed to the potential outcome under the treatment actually received.

Unbiasedness: correct repeated-sample mean at a fixed sample size.

Estimator consistency: concentration near the target as sample size grows.

In causal analysis, consistency links the observed outcome to the potential outcome under the treatment received.

**Practice:** A rule uses the first observation to estimate the population mean, even when the file grows. Can it be unbiased and inconsistent?

**Explanation:** Yes. With independent draws from one distribution with a finite mean and positive finite variance, the first draw has the right mean. Its distribution never concentrates as the file grows.

### 05. Put a tolerance around the target

> **Previous**  Consistency asks whether large samples usually put us near the target.  
> **Next**  What happens if we keep only the first coin payout?  

Suppose the target slope is 1 and a difference of 0.1 matters to a policy maker.

Count how often the estimate falls below 0.9 or above 1.1 as sample size grows.

What does consistency require for an even tighter tolerance?

**Solution**

For every fixed \(\epsilon>0\), the probability \(P(\lvert\widehat b_n-1\rvert>\epsilon)\) must tend to zero. The definition does not require every larger draw to be closer.

### 06. Can an estimator be right on average forever?

> **Previous**  For any fixed tolerance, the chance of missing it must go to zero.  
> **Next**  Why does the share of heads settle near one half?  

A fair coin pays either 0 or 2 with equal probability. Record the first payment and ignore every later draw.

Its expected value is 1, the population mean.

For 10 draws and for a million draws, find the probability of missing the mean by more than 0.5.

**Solution**

The probability is one at either size. This unbiased rule never learns from later observations.

### 07. The law of large numbers stabilizes averages

> **Previous**  The first payout averages one across samples but stays far from one.  
> **Next**  What if we add a shrinking bonus to the average coin payout?  

Count a head as 1 and a tail as 0. The absolute mean \(E[|Y|]\) averages the size of a draw, ignoring its sign. Here it is finite.

Imagine repeatedly drawing independent zero-or-one observations with probability one half of obtaining one. The sample average need not be exactly one half, but as the number of draws grows it concentrates near one half. The law of large numbers gives conditions under which sample averages approach their population means. Independent, identically distributed observations with a finite absolute mean provide one familiar set of sufficient conditions.

Follow one simulated sequence. After ten draws, a single new observation can still move the average quite a bit. At fifty draws, a run of ones can pull it up again. By two hundred and fifty draws, each new observation carries much less weight.

A probability limit is the value an estimator concentrates near as sample size grows. Consistency means that this limit equals its target. Averages inside an omitted-variable regression may stabilize perfectly while its coefficient converges to the wrong target. To see why, we must calculate the population relationship retained by the short model. The theorem reduces sampling fluctuation. It does not delete the omitted mechanism.

For independent draws from the same distribution with a finite expected absolute value, the law of large numbers says the sample average gets close to the population mean with high probability.

Consistent estimator: concentrates near its target as the sample grows.

[Try the coin tosses](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&mode=class&page=7&v=6308a1f2e409). Follow the running share as the tosses accumulate. Try a longer sequence and compare where the share ends up.

### 08. Can a biased rule converge to the target?

> **Previous**  The share of heads can briefly move away from one half as we add tosses.  
> **Next**  How does the first draw compare with the average plus a small bonus?  

Return to the fair coin that pays 2 for heads and 0 for tails. The average payout is twice the share of heads. Add \(1/n\) to that average.

A single payout has variance 1. Averaging \(n\) independent payouts reduces it to \(1/n\). Adding a fixed bonus changes the mean by \(1/n\) and leaves variance unchanged.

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

> **Previous**  The bonus creates bias at every sample size but vanishes in the limit.  
> **Next**  How much of the variation in schooling comes from ability?  

Draw \(Y_i\) independently from the same population with mean \(\mu\) and positive finite variance \(\sigma^2\). An arrow marked \(p\) means the chance of missing the limit by any fixed tolerance tends to zero.

Suppose Y observations are independent draws with mean mu and a positive finite variance. Estimating mu using only the first observation is unbiased, because that observation has mean mu. But collecting more unused observations does not make this estimator concentrate near mu. Its distribution stays unchanged. It is not consistent when the population has positive variance.

Now use the sample mean plus one divided by n. Its repeated-sample mean is mu plus one divided by n, so it is biased at every finite n. Under a law of large numbers, a result giving conditions for sample averages to approach population averages, the sample mean converges to mu and the added term vanishes, making the estimator consistent. These examples explain why neither finite-sample unbiasedness nor a small standard error alone settles the large-sample question.

\(\begin{aligned}\widehat\mu_n&=Y_1\\[2pt]E[\widehat\mu_n]&=\mu\\[2pt]\operatorname{Var}(\widehat\mu_n)&=\sigma^2>0\end{aligned}\)

\(\widetilde\mu_n=\overline Y_n+1/n\): bias \(=1/n\), but \(\widetilde\mu_n\xrightarrow{p}\mu\).

### 10. Measure co-movement before calculating the limit

> **Previous**  An unbiased rule can fail to converge, and a biased rule can converge.  
> **Next**  What puts a fitted slope above or below its true value?  

Use the Week 3 omitted-variable calculation. Schooling is \(X=A+V\), where ability \(A\) and the other influence \(V\) are independent, each with variance 1. What fraction of a schooling difference predicts ability?

Before running the simulation, use our omitted variable argument. We need two ingredients. How much does ability contribute to earnings? And how much does ability tend to change with schooling?

Start with the spread of schooling. It contains two independent sources of variation, each with variance one. Together they give a variance of two.

Now take the covariance with ability. The ability component contributes its own variance, one. The independent component contributes zero.

Divide one by two. In our model, a difference of one unit in schooling predicts half a unit of difference in ability. Check the direction of that regression. We are predicting the missing factor from the included one. How will that half enter the earnings slope?

The independent components add variation. \(\operatorname{Var}(X)=\operatorname{Var}(A)+\operatorname{Var}(V)=2\).

Only ability moves with itself. \(\operatorname{Cov}(X,A)=\operatorname{Var}(A)+\operatorname{Cov}(V,A)=1+0=1\).

To predict ability from schooling, divide by schooling variance. The slope is \(1/2\).

**Practice:** What would the slope be if we reversed the regression and predicted schooling from ability?

**Explanation:** The covariance stays at 1. The denominator becomes \(\operatorname{Var}(A)=1\), so the slope becomes 1. That answers a different question.

### 11. Write the estimation error as a ratio

> **Previous**  Ability accounts for half the variance of schooling in this example.  
> **Next**  What does the average product in the numerator approach?  

Draw independent observations from the same model \(Y_i=a+bX_i+u_i\). Assume \(X\) varies and the averages of \(X^2\) and \(u^2\) in the population are finite. These are second moments.

Insert the equation for \(Y_i\) into the simple slope. The centered inputs sum to zero.

Cancel the intercept and divide numerator and denominator by \(n\).

**Solution**

\(\widehat b-b=\dfrac{n^{-1}\sum_i(X_i-\bar X)u_i}{n^{-1}\sum_i(X_i-\bar X)^2}\). The denominator measures variation available to identify a slope.

### 12. Follow the numerator to its limit

> **Previous**  The slope error depends on how the input and error move together.  
> **Next**  When can we divide the two limits to find the limiting slope?  

Expand the numerator as \(\overline{Xu}-\bar X\bar u\). A bar means an average over the sample.

Apply the law of large numbers separately to the product and the two factors.

Why would replacing the mean of products by the product of means be a mistake?

**Solution**

The limit is \(E[Xu]-E[X]E[u]=\operatorname{Cov}(X,u)\). It vanishes under zero covariance. A large sample cannot force this population covariance to vanish.

### 13. When is division safe?

> **Previous**  The numerator approaches the covariance of the input and the error.  
> **Next**  Where should slopes cluster when we omit ability?  

The denominator equals \(\overline{X^2}-\bar X^2\). Its limit is \(\operatorname{Var}(X)>0\).

When two quantities settle near fixed numbers and the divisor stays away from zero, their ratio settles near the ratio of those numbers.

What is the limit of the fitted slope?

**Solution**

\(\operatorname{plim}\widehat b=b+\operatorname{Cov}(X,u)/\operatorname{Var}(X)\). The probability limit is the value the slope approaches in probability as the sample grows.

### 14. Calculate the wrong limit before simulating it

> **Previous**  We can take the ratio when the input has positive, finite variance.  
> **Next**  What if more variation in schooling comes from sources unrelated to ability?  

Ability adds one unit to earnings and the previous calculation gave a slope of one half. Use those two numbers to predict where repeated estimates will gather.

The variance of X is two because it adds two independent variance-one components. Its covariance with ability is one. The auxiliary slope of ability on X is therefore one half. Since the direct ability coefficient in Y is one, omitted-variable bias contributes one half to the direct X coefficient of one.

The resulting short slope has probability limit 1.5. This prediction follows from the model before we inspect any simulated histogram. The controlled regression targets one under its stated assumptions. The exercise demonstrates why a known data-generating rule is valuable: we can distinguish a method's target from the random deviations around it.

\(\delta_1=\dfrac{\operatorname{Cov}(X,A)}{\operatorname{Var}(X)}=\dfrac12\) The slope of ability on schooling is one half.

\(\operatorname{plim}\widehat b_{\mathrm{short}}=1+\dfrac12=1.5\) The probability limit, written \(\operatorname{plim}\), is the value the estimate approaches in probability. The extra 0.5 comes from ability.

### 15. Which component changes the limit?

> **Previous**  Omitting ability shifts the limiting slope from 1 to 1.5 here.  
> **Next**  In the original simulation, what changes as samples grow?  

Return to \(X=A+V\) and \(Y=1+X+A+U\) with independent inputs. Keep the variance of ability \(A\) at 1.

Increase the variance of \(V\) from 1 to 3. Ability still enters both equations.

Recompute the covariance, denominator and limiting slope.

**Solution**

The covariance of \(X\) with \(A+U\) remains 1. Input variance rises to 4, so the short slope approaches \(1+1/4=1.25\). For the histogram, reset the variance of \(V\) to 1.

### 16. Compare repeated samples at two sizes

> **Previous**  Tripling the independent variance lowers the limiting slope to 1.25.  
> **Next**  How would you assess a new estimator that approaches 1.4?  

Use the original variance of 1 for \(V\). Each bar counts slopes in a range. Stata drew 300 samples per size. The activity draws fresh samples.

The graph uses 300 Stata-generated replications at each sample size, 100 and 1,000. Each replication draws a new sample from the same constructed population and estimates the short and controlled slopes. A replication is one repetition of the entire sampling-and-estimation process.

Start with the orange bars for samples of one hundred. Now increase the sample size to one thousand. The bars narrow around one and a half. Include ability in the same samples. The teal bars cluster around one. Return to the smaller samples. Both sets spread out, but their centers remain apart.

Select the larger sample size. Both collections should become less spread out, but they need not move toward the same center. The short estimates concentrate near 1.5, while the controlled estimates concentrate near one. These are simulation results, not observed labor-market effects. They illustrate the specific assumptions we built into the experiment.

[Run new samples](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&mode=class&page=16&v=6308a1f2e409). Compare samples of 100 and 1,000 people. How does the spread of each slope change? Which one stays centered on the direct effect?

**Practice:** Switch from 100 to 1,000 observations and then include ability. Which change mainly reduces spread? Which moves the center?

**Explanation:** Larger samples narrow each cluster. Accounting for ability brings its center from about 1.5 to the target of 1 in this design.

### 17. More data, wrong limit

> **Previous**  The two clusters narrow around 1.5 without ability and 1 with it.  
> **Next**  Why does the gap between 1.4 and 1 matter even in large samples?  

Now change the example. Suppose another estimator approaches 1.4 while the effect of interest stays at 1. Mark both numbers before judging the estimator.

Put one on the number line as the causal target. Suppose the estimator converges in probability to one point four. Is it consistent for our target? How far away is the limit? Think about whether this information alone gives you the average estimate over repeated samples.

[Practice Q06.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=6&q=06.1)

**Practice:** An estimator converges in probability to 1.4. Is it consistent for the causal target of 1? Find the limiting gap. Can we infer its expected bias from that limit alone?

### 18. More data, wrong limit: explanation

> **Previous**  This example sets the target at 1 and the limiting value at 1.4.  
> **Next**  Why might a restaurant sell more meals on days with higher prices?  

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

> **Previous**  A fixed gap between the limit and the target rules out consistency.  
> **Next**  How do demand and supply shocks enter the market price?  

Suppose customers choose fewer meals at higher prices, holding their desire to eat out fixed.

A busy restaurant raises its price on days when more people want a table.

We may see more meals sold at higher prices, even if each customer would buy less after a price increase.

More days of data can measure that positive relationship very precisely.

A demand increase raises the market price.

More meals may sell at that higher price.

Many days can reveal a precise positive association even with downward-sloping demand.

### 20. Solve for the price that clears the market

> **Previous**  A shift in demand can raise both the price and the number of meals sold.  
> **Next**  Which slope emerges when demand shifts more than supply?  

Let \(P\) be the meal price and \(Q\) the number of meals. Demand \(Q=12-P+d\) shifts with diners’ interest \(d\). Supply \(Q=2+P+s\) shifts with capacity \(s\). Assume independent shifts with mean zero.

At the market price the quantities demanded and supplied agree.

Equate the two expressions and isolate the price \(P\).

**Solution**

\(P=5+(d-s)/2\). The demand shock is part of the price. A regression of quantity on price generally cannot isolate the demand slope.

### 21. Which slope will the market data reveal?

> **Previous**  Price rises with a positive demand shock and falls with a supply increase.  
> **Next**  Back in the schooling example, what does one large sample show?  

Let the variances of \(d\) and \(s\) be 3 and 1. Sample independent days from this market.

The price variance is \((3+1)/4=1\). The covariance of price with the demand shock is \(3/2\).

Use the ratio formula with the demand slope of \(-1\).

**Solution**

The fitted slope tends to \(-1+1.5/1=0.5\). A supply shift unrelated to demand would give a different source of price variation.

### 22. Read one large generated sample

> **Previous**  The market slope approaches 0.5 even though the demand slope is −1.  
> **Next**  What if people report their years of schooling with random error?  

Back in the schooling simulation, compare the two fitted slopes with the true direct effect of 1.

In the simulated sample of four thousand observations, the short slope is about one point five two. Its standard error is only zero point zero one four. The controlled slope is about one. Notice how precisely the short regression estimates a quantity far from the direct effect.

Do not interpret the small SE as evidence against the omitted-variable explanation. The SE concerns sampling variation under the fitted comparison. The known population model tells us the comparison targets a different value when ability is omitted. A real application needs a substantive design argument because its true coefficient is not available for this check.

**Practice:** The short regression uses 4,000 workers. How can its standard error be small even when its slope misses the direct effect?

**Explanation:** The standard error measures sampling variation around the short regression slope. Omitting ability shifts its limit to 1.5 while the direct effect stays at 1.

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

> **Previous**  The short regression gives a precise estimate near the wrong target.  
> **Next**  How does that noise affect positive and negative slopes?  

Now isolate a reporting problem. True schooling is \(X\), recorded schooling is \(W=X+v\), and earnings follow \(Y=a+bX+u\).

Assume independent draws and finite variances, with \(\operatorname{Var}(X)>0\). Let \(v\) have mean zero and be independent of \(X\) and \(u\). Assume \(\operatorname{Cov}(X,u)=0\).

Compare the covariance of \(W\) with \(Y\) and the variance of \(W\).

**Solution**

The covariance is \(b\operatorname{Var}(X)\). The variance is \(\operatorname{Var}(X)+\operatorname{Var}(v)\). Noise enlarges only the denominator in this simple model.

### 24. Does the direction depend on the sign?

> **Previous**  Independent reporting noise adds variation to measured schooling.  
> **Next**  How can we compare deviations from the mean across sample sizes?  

Let true schooling variance be 4 and reporting variance 1. The multiplier on the true slope is \(4/5\).

Try slopes of \(+10\) and \(-10\).

Describe both movements with the same phrase.

**Solution**

The probability limits are 8 and \(-8\). Both shrink toward zero. This is attenuation. Other measurement mechanisms or additional regressors may change the conclusion.

### 25. Are 55 heads more surprising than 210?

> **Previous**  In this simple model, either slope shrinks toward zero.  
> **Next**  What shape emerges when we rescale fluctuations in the share of heads?  

Our simulated slopes spread out less in larger samples. For a fair coin tossed independently, compare 55 heads in 100 tosses with 210 in 400. Which share is more unusual?

A larger sample can make estimates less variable. How can we compare a surprise in a small sample with a surprise in a large one? Toss a fair coin. In the smaller study we see fifty five heads in a hundred tosses. In the larger study we see two hundred ten heads in four hundred tosses. That is five percentage points above half in the first study, and two and a half in the second. Across repeated studies the spread also falls by half. Which result is farther from half in standard deviation units?

The shares are 0.55 and 0.525. Their distances from one half are 0.05 and 0.025.

Across repetitions, the standard deviations of those shares are 0.05 and 0.025. Divide each distance by its own standard deviation.

**Practice:** Which share is farther from one half in standard deviation units? What if the larger study had 220 heads?

**Explanation:** Both are one standard deviation above one half. With 220 heads the larger study gives 0.55, two standard deviations above one half.

### 26. The central limit theorem describes scaled fluctuations

> **Previous**  The same distance in percentage points can mean a different number of standard deviations.  
> **Next**  Why multiply a centered average by the square root of sample size?  

The central limit theorem says that for independent draws from one distribution with finite positive variance, the centered sample mean divided by its standard deviation approaches a standard normal distribution. How do we keep the spread visible?

Take independent zero-or-one draws with a one-half chance of one. Their sample average has mean one half. Its standard deviation is 0.05 with a hundred draws and 0.025 with four hundred. The average stays centered at one half and its spread shrinks.

To see a stable shape, subtract one half and multiply by the square root of the number of draws. The scaled average has standard deviation 0.5. As the sample grows, its distribution approaches a normal bell shape. The central limit theorem describes this scaled distribution. The law of large numbers told us where the original average settles.

For the graph, subtract one half from each sample average. Divide that difference by the standard deviation of the average. This gives the horizontal axis in standard deviations. With four draws, we see five possible averages. With sixteen draws, the bars move closer together. At sixty-four draws, the bar areas closely follow the areas under the normal curve.

The second formula shows the analogous result for a coefficient under suitable sampling and regression assumptions. Beta hat minus beta is its estimation error. The arrow marked d means probabilities of falling below fixed cutoffs approach those of the normal limit. Omega is the variance in that limiting distribution. We still need an argument that the estimator centers on the coefficient we want.

Average of independent zero-or-one draws, each with mean 1/2: \(SD(\overline Y)=0.5/\sqrt n\) Multiply the centered share by \(\sqrt n\) to get standard deviation 0.5, then divide by 0.5 to reach 1.

Coefficient analog: \(\sqrt n(\widehat\beta-\beta)\overset d\longrightarrow N(0,\Omega)\) The arrow describes a limiting distribution. The normal curve has mean zero and variance \(\Omega\) under the stated conditions.

[Explore the sampling distribution](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&mode=class&page=26&v=6308a1f2e409). The scaled difference has a standard deviation of 0.5. The animation divides it by 0.5 so its standard deviation is 1. Compare the raw and scaled spreads as the sample grows.

### 27. Why multiply by the square root of sample size?

> **Previous**  Rescaling keeps the spread visible as the share approaches one half.  
> **Next**  Which average drives the fluctuations in a fitted slope?  

For independent observations with mean \(\mu\) and variance \(\sigma^2\), the sample mean has variance \(\sigma^2/n\).

Subtract \(\mu\), then multiply by \(\sqrt n\).

Compute the variance again. What has scaling achieved?

**Solution**

The scaled error has variance \(n(\sigma^2/n)=\sigma^2\). We can study a stable shape even as the unscaled errors concentrate around zero.

### 28. Which average matters for a slope?

> **Previous**  That scaling keeps the variance stable for independent, identical draws.  
> **Next**  How does more input variation affect precision when noise is constant?  

Write \(\mu_X=E[X]\). Under zero conditional mean, the product \(g_i=(X_i-\mu_X)u_i\) averages to zero in the population.

Assume independent, identically distributed observations. Let \(X\), \(u\) and the product \(g_i\) each have finite, positive variance.

Why can we use the product in a large-sample argument even though the sample slope uses \(\bar X\)?

**Solution**

The change is \((\mu_X-\bar X)\bar u\). Each average error is typically of size \(1/\sqrt n\), so the product has size \(1/n\). Even after multiplying by \(\sqrt n\), it shrinks toward zero.

### 29. How does input variation enter the limiting spread?

> **Previous**  The key average pairs each centered input with its error.  
> **Next**  How fast does a standard error fall under comparable sampling?  

The scaled product average has limiting normal variance \(\operatorname{Var}(g_i)\). The denominator settles near \(V=\operatorname{Var}(X)\).

Dividing a variable by \(V\) divides its variance by \(V^2\).

Under constant conditional error variance \(\sigma^2\), simplify the result.

**Solution**

Then \(\operatorname{Var}(g_i)=V\sigma^2\). The limiting normal distribution has variance \(\sigma^2/V\). The approximate variance of the unscaled slope is \(\sigma^2/(nV)\).

### 30. Square-root sample-size gains require a comparable sampling model

> **Previous**  With constant error variance, wider input variation improves precision.  
> **Next**  Does doubling the sample halve the standard error?  

Use independent districts drawn from one population. Assume zero mean error at each staffing ratio, positive finite staffing variance and finite variances for the error and its product with centered staffing. How fast does uncertainty fall?

Return to districts. Here X is the staffing ratio, and we fit a simple regression with an intercept. Look at the denominator of the slope formula. It is the sample average of squared staffing deviations. With independent observations from one population and finite variance, it approaches Q, the population variance of staffing. We need Q to be positive because the slope needs some staffing variation.

In the numerator, add the products of staffing deviations and population errors and divide by the square root of sample size. For the limit argument, center staffing at its population mean. If the error has zero conditional mean, the products have mean zero. With finite product variance S, the central limit theorem gives a normal limit with variance S. Replacing the population center by the sample center changes the scaled sum by a term that goes to zero: the difference between the centers goes to zero, while the square-root scaled average error has stable spread if the error variance is finite.

The ratio therefore approaches a normal distribution with variance S divided by Q squared. That is for the slope error multiplied by the square root of sample size. Divide the variance by n for the slope estimate itself. This is why four times as many comparable observations roughly halves the standard error. That improvement concerns uncertainty around the limit.

Start with a hundred observations. Double the sample to two hundred and the standard error falls to about seventy-one percent of its original size. To cut it in half, we need four hundred comparable observations.

\(\sqrt n(\widehat\beta_1-\beta_1)=\dfrac{n^{-1/2}\sum_i(X_i-\bar X)u_i}{n^{-1}\sum_i(X_i-\bar X)^2}\).

Positive denominator limit: \(Q=\operatorname{Var}(X)>0\).

With \(S=\operatorname{Var}[(X-E X)u]\), approximate slope variance is \(S/(nQ^2)\).

### 31. How much data would halve uncertainty?

> **Previous**  The standard error falls as the square root of sample size grows.  
> **Next**  What if the interval narrows around the wrong quantity?  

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

### 32. Can a smaller standard error make a conclusion worse?

> **Previous**  Under the same conditions, halving it takes about four times the data.  
> **Next**  How do a test and an interval use the same standard error?  

Suppose a slope tends to 1.5 while the policy effect is 1. Use an estimate of 1.5 for illustration.

Form approximate 95 percent intervals using standard errors of 0.3 and 0.03.

Which interval contains 1? Which parameter is the calculation designed to cover?

**Solution**

The intervals are about \([0.912,2.088]\) and \([1.441,1.559]\). Valid inference around the short regression slope can exclude the policy effect.

### 33. Why estimate an interval around a random estimate?

> **Previous**  A narrower interval can be less likely to cover the causal effect.  
> **Next**  How can we check two zero restrictions without letting opposite signs cancel?  

Suppose a slope estimate is 0.24 with a valid large-sample standard error of 0.10.

Test whether the slope equals 0.05. Use a two-sided 5% test with the standard normal approximation.

Construct the matching 95% confidence interval. Does it give the same decision?

**Solution**

The statistic is \((0.24-0.05)/0.10=1.9\), below the cutoff of 1.96. The interval \([0.044,0.436]\) contains 0.05. Both methods fail to reject the claim at 5%.

### 34. Why square the departures?

> **Previous**  A two-sided test and its matching interval agree on which values to reject.  
> **Next**  What can a restricted regression tell us about omitted terms?  

How can we check two zero restrictions without letting opposite signs cancel?

Suppose two estimates target coefficients that are both zero under our hypothesis. Express each estimate in standard error units. If the resulting numbers are approximately independent standard normal draws, the sum of their squares is approximately chi squared with two degrees of freedom. Why square them? A large positive and a large negative departure should both count against the hypothesis. Correlated estimates require a correction for their covariance.

Under the joint hypothesis, suppose the two estimates divided by their standard errors are approximately independent standard normal draws.

The sum of their squares then has an approximate chi-squared distribution with two degrees of freedom, one per independent direction.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&mode=class&page=34&v=6308a1f2e409).

**Practice:** The standardized estimates are 2 and −2. What is the sum of their squares?

**Explanation:** \(2^2+(-2)^2=8\). In general a joint test must account for covariance. This calculation illustrates the reference distribution.

### 35. A restricted-model LM test asks what the omitted columns still explain

> **Previous**  A joint check counts departures in both directions and must allow for correlation between estimates.  
> **Next**  Can experience explain what a schooling-only wage model misses?  

In Week 5 we fitted two models to test a joint claim. Can we learn from the smaller model alone? A Lagrange multiplier (LM) test starts with the fit that imposes the null.

Last week we compared the fit of two regressions. This time, start with the errors the smaller model leaves behind. Can the omitted variables predict those misses?

Suppose we claim that experience and its square both have zero slopes in a wage model. Fit wages on schooling and an intercept. Keep the residuals.

Predict those residuals using schooling, experience, experience squared and an intercept. Why include schooling again? We want the extra information in experience after allowing for its relationship with schooling.

Multiply the supporting regression’s R squared by the number of observations. This gives the Lagrange multiplier statistic for this test. Under the stated assumptions and the null, its distribution approaches a chi squared distribution with two degrees of freedom. A large value counts against the two restrictions together.

For example, keep schooling and exclude experience and its square from a wage regression. Both excluded slopes are zero under the null, so there are \(q=2\) restrictions.

Predict the saved residuals with all inputs in the larger model, including the intercept. Call this supporting regression’s fit \(R^2_{\rm aux}\).

Under the null, with independent sampling, correct linear mean, constant error variance, sufficient variation and finite moments, \(nR^2_{\rm aux}\xrightarrow{d}\chi_q^2\). The arrow denotes convergence in distribution.

**Practice:** Why could a regression of these residuals on schooling and an intercept alone tell us nothing new?

**Explanation:** Least squares has already made residuals sum to zero and their products with schooling sum to zero. The added columns provide the new information.

### 36. What does the restricted fit leave behind?

> **Previous**  The test looks for patterns the excluded terms explain in the residuals.  
> **Next**  Which coefficients count when we choose a reference distribution?  

A wage regression includes schooling. We want to test whether experience and its square both have zero coefficients.

Fit the model with just an intercept and schooling. Save its residuals on the common sample.

Why can a regression of those residuals on schooling alone teach us nothing new?

**Solution**

Least squares already made the residuals orthogonal to the constant and schooling. Include both proposed terms alongside the original columns to check what remains predictable.

### 37. Why count restrictions instead of columns?

> **Previous**  The second regression uses the first regression’s residuals as its outcome.  
> **Next**  How would you test two exclusions using a reported fit of 0.012?  

The auxiliary regression contains a constant, schooling, experience and experience squared.

Assume independent observations with zero conditional mean errors and equal conditional error variance, called homoskedasticity. Assume sufficient variation and finite moments.

Count the free slopes in the larger model and the restrictions in the null.

**Solution**

There are three slopes but only two excluded terms. The conventional large-sample reference uses two degrees of freedom.

### 38. Count the restrictions before choosing an LM reference

> **Previous**  Each independent restriction adds one degree of freedom to the test.  
> **Next**  How much confidence can we place in a decision near the cutoff?  

Count how many independent restrictions the test imposes.

A conventional homoskedastic LM exercise has n=500, auxiliary R squared 0.012 and two excluded-coefficient restrictions. Calculate the statistic and compare it with the 5% chi-squared critical value 5.991 for two degrees of freedom. Would a three-degree-of-freedom critical value answer the stated question?

**Practice:** A conventional homoskedastic LM exercise has n=500, auxiliary R squared 0.012000 and two excluded-coefficient restrictions. Calculate the statistic and compare it with the 5% chi-squared critical value 5.991 for two degrees of freedom. Would a three-degree-of-freedom critical value answer the stated question? Treat the supplied value as exact. Could rounding it to three decimals hide a different decision?

### 39. Count the restrictions before choosing an LM reference: explanation

> **Previous**  The decision uses the sample size, the auxiliary fit and two restrictions.  
> **Next**  Can two fits printed as 0.012 produce different decisions?  

\(LM=500\times0.012=6\). Two restrictions give the 5% cutoff of 5.991.

Take the supplied R squared as exact. Five hundred times zero point zero one two equals six. With two independent restrictions, the five percent cutoff is just below six, so we narrowly reject. A third degree of freedom would change the question.

What if the software printed only three decimals? A displayed value of zero point zero one two could mean a statistic anywhere from about five point seven five to six point two five. Use the unrounded result before making a decision.

The LM statistic is \(500\times 0.012=6\). With \(q=2\) restrictions, the 5% cutoff is \(5.991\). Six is just above the cutoff, so we reject under the stated assumptions. Compare unrounded values when a result is this close.

A value printed as 0.012 can give an LM statistic from about 5.75 to 6.25. Use the unrounded value.

### 40. Could two identical printouts imply opposite decisions?

> **Previous**  The rounded fit puts the test close enough to the cutoff to need more digits.  
> **Next**  Which model do we fit first for each test?  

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

### 41. Which test starts with which model?

> **Previous**  Rounding can hide differences that put the statistic on opposite sides.  
> **Next**  How does precision change when we use all 420 districts instead of 105?  

A report asks whether three added coefficients are jointly zero. The restricted model is easy to fit.

A Wald test measures how far the larger model’s coefficients lie from their restrictions. The LM test starts with the restricted fit.

When would you expect similar conclusions, and when would you check the assumptions again?

**Solution**

For the same restrictions in a large sample, both tests have the same limiting null distribution under suitable assumptions. Small samples can give different decisions. Unequal variances require an appropriate version of each test.

### 42. Compare sample size and precision in the district data

> **Previous**  The Wald test starts with the full fit, the multiplier test with the restricted fit.  
> **Next**  Why does the district standard error fall by less than half?  

Run subset_setup.do once per draw and keep the marked data in memory. The seed sets the starting point for a reproducible draw. The command scalar saves the staffing standard error _se[str] under the name se105.

Run the subset setup once. It marks one hundred and five districts. Keep those data in memory and record the selected identifiers.

Fit the regression on the marked districts. We need the uncertainty around the staffing slope. Save the robust standard error for staffing before you run the next command.

Then fit the same equation on all four hundred and twenty districts. Divide the first standard error by the second. Must this ratio equal two?

Change the seed in a copy of the setup. Run that copy and repeat both fits. Check that your selected districts change while the full result stays the same. Save your results before opening the technical reference file. It restores the original draw.

regress score str el if small_sample==1, vce(robust)

scalar se105 = _se[str]

regress score str el, vce(robust)

display se105 / _se[str]

[Practice Q06.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=6&q=06.2)

**Practice:** Record the selected IDs. Use the commands shown to compare the staffing standard errors and check how staffing varies in each sample. Change the seed in a copy of the setup. Start from the original CSV order and check that the IDs change while the full fit stays fixed.

### 43. Compare sample size and precision in the district data: explanation

> **Previous**  We fit the same staffing equation to the smaller and larger samples.  
> **Next**  How could you isolate the role of ability in a simulation?  

The square-root rule is a benchmark. A different sample can also change the estimated spread.

First compare the sample sizes. We used 105 districts in the fixed random subset and all 420 in the larger fit. That is four times as many observations.

In the sample of one hundred and five districts, the slope is about minus zero point one eight. Its robust standard error is about zero point six nine. For all four hundred and twenty districts, the slope is about minus one point one zero and the standard error is about zero point four three. Put the standard error from the smaller sample on top. Divide it by the standard error from the full sample. Using the unrounded values gives a ratio of about one point five nine.

The square-root calculation suggests a ratio near two when information per observation is comparable. This one realized subset has its own staffing distribution and residuals, so its ratio need not be exactly two. Report the estimates and sample composition together, and use the design argument to assess their causal meaning.

Standard error in 105 districts
\(0.689649\)

Standard error in 420 districts
\(0.432847\)

Ratio of standard errors
\(\frac{0.689649}{0.432847}\approx 1.59\)

The ratio need not equal two. Staffing variation and the residuals differ across the two samples.

### 44. Design a simulation that could disprove your intuition

> **Previous**  The samples differ in more than size, so the precision gain can differ too.  
> **Week 7**  Should a change in income predict a dollar change or a percent change?  

Generate independent standard normal \(A,V,U\). Keep \(Y=1+X+A+U\). Compare \(X=A+V\) with \(X=V\).

In each design regress \(Y\) on a constant and \(X\) alone. Repeat at sample sizes 100 and 1,000. Record the average slope and the fraction within 0.1 of one.

Predict how each result will change as samples grow. What would a small spread fail to establish?

**Solution**

With the shared ability component the estimates cluster near 1.5. With \(X=V\) they cluster near 1. A small spread establishes repeatability under the design, even around a wrong target.

## Appendix

Further examples, practice and technical derivations for study after class.

### 45. The OLS large-sample argument separates a stable denominator from random scores

> **In class**  Changing how schooling is generated lets us test the source of the bias.  
> **Week 7**  Should a change in income predict a dollar change or a percent change?  

Optional matrix argument. Stack the inputs for row \(i\) in column \(x_i\), including a one for the intercept. For independent, identically distributed rows assume finite second moments of \(x_i\) and the product \(x_i u_i\), zero mean product and invertible \(Q\). The product column is the score here.

Let x i be the list of regressors for observation i, including the intercept, written as a column. In Q, each entry averages a product of two regressor entries. For example, the staffing and income entry is the average of staffing times income. Q is a second-moment matrix. Its entries use the original values. A covariance matrix would first subtract their means. Assume independent observations from one population, invertible Q, zero average regressor-error products and the finite moments needed for the two limit results.

The scaled O L S estimation error has two parts. The inverse sample second-moment matrix approaches Q inverse. The sum of regressor-error products divided by square root n approaches a normal distribution with covariance S. Here S averages the outer product of a regressor-error column with itself, meaning one product for each pair of entries. The regressor-error column has mean zero under the moment assumption, so S is its covariance.

The asymptotic covariance of the scaled estimator is Q inverse, times S, times Q inverse. Asymptotic describes what happens as the sample grows. Dividing this matrix by n gives the large-sample covariance approximation for the original coefficient estimates.

\(\begin{aligned}Q&=E[x_i x_i^{\prime}]\\[2pt]E[x_i u_i]&=0\\[2pt]S&=E[u_i^2 x_i x_i^{\prime}]\end{aligned}\)

\(\sqrt n(\widehat\beta-\beta)=[n^{-1}\sum_ix_ix_i^{\prime}]^{-1}n^{-1/2}\sum_ix_iu_i\).

\(\begin{aligned}\sqrt n(\widehat\beta-\beta)&\xrightarrow{d}N(0,Q^{-1}SQ^{-1})\\[2pt]\operatorname{Var}(\widehat\beta)&\approx\dfrac{Q^{-1}SQ^{-1}}{n}\end{aligned}\)

## Worked example · Can more data fix the wrong slope?

**Class slide 14**  Keep the schooling simulation’s true slope fixed. Now change the number of observations.

A simulation sets the causal return to schooling at 1. Omitted ability adds 0.5 to the limiting slope, the value estimates approach as samples grow.

Where will repeated estimates cluster as the sample grows?

More observations make the estimates cluster closer together. If ability is missing from the model, that cluster can still be centered on the wrong value.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=06&slide=6&v=6308a1f2e409&study=4f759bd411f4#example)

**Next**  What if more variation in schooling comes from sources unrelated to ability?
