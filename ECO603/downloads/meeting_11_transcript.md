# 11. Time series: stationarity, persistence and dynamic completeness

Use persistence and stationarity to decide what a fitted time-series relationship describes.

## Full class

### 01. When is a persistent time series stable enough for the model?

How long does a shock last? Does the distribution stay stable? Can yesterday’s information improve today’s prediction?

A lagged outcome can carry a shock forward for several periods. Our next question is whether this propagation settles into a stable process and whether past information still helps predict the remaining error. Stationarity concerns stability of distributions or moments. Weak dependence concerns restrictions on information shared across distant dates.

We now introduce an autoregressive model, which predicts an outcome using its own past values. We compare a fading response with a random walk, in which new shocks accumulate permanently, and then examine a finite-memory moving-average example. We then make dynamic completeness explicit. These are assumptions and modelling questions, not conclusions that follow from seeing a smooth line in the data.

Distinguish persistence, stationarity and dependence.

Then ask whether the conditional mean has used the relevant past information.

### 02. An AR(1) model carries the outcome forward

The persistence parameter determines whether shocks fade.

An autoregressive model predicts a series using its own earlier values. Order one means that the immediately preceding outcome enters. In the equation, a is an intercept, rho is the coefficient carrying yesterday's level into today, and epsilon is a new innovation: an unexpected disturbance with mean zero given the earlier history.

Set rho to 0.6 and give the series a one-unit innovation, holding later innovations fixed. Its level difference is one immediately, 0.6 next period, 0.36 after that and progressively smaller values later. Contrast rho equal to one: the difference remains one at every later date. The first process forgets the original innovation, while the second keeps it. These paths give an intuitive basis for the stability and stationarity definitions that follow.

\(Y_t=a+\rho Y_{t-1}+\varepsilon_t\)

One innovation with \(\rho=0.6\): \(1,0.6,0.36,0.216,\ldots\)

### 03. What does a long-run mean have to satisfy?

Consider \(Y_t=2+0.6Y_{t-1}+\varepsilon_t\) with mean-zero innovations. Suppose the mean is the same at both dates.

Call the common mean \(m\). Average both sides of the equation.

Solve for \(m\). Would a process starting at zero already have that mean?

**Solution**

The equation \(m=2+0.6m\) gives \(m=5\). A process starting at zero has mean 2 after one step. Stability alone does not make an arbitrary start stationary.

### 04. Trace a surprise around that mean

Start at 5 and add a one-time innovation of 2. Set all later innovations to zero.

Record the outcome and its deviation from 5 for three dates.

What fraction of the initial deviation remains two periods later?

Periods since shock | 0 | 1 | 2
--- | --- | --- | ---
Outcome | ? | ? | ?
Gap | 2 | ? | ?

**Solution**

Periods since shock | 0 | 1 | 2
--- | --- | --- | ---
Outcome | 7 | 6.2 | 5.72
Gap | 2 | 1.2 | 0.72

The outcomes are 7, 6.2 and 5.72. The deviations are 2, 1.2 and 0.72. The remaining fraction is \(0.6^2=0.36\).

### 05. Stationarity describes stable statistical features

For the usual AR(1) with fresh shocks of positive variance, \(|\rho|<1\) makes past shocks fade. The starting value also matters.

A series can fluctuate from month to month and still have stable statistical features. Under covariance stationarity, its mean and finite variance stay the same over time. The covariance of two dates depends on their distance apart. For example, the covariance of January and February is the same as the covariance of June and July.

In the autoregression, when the absolute value of rho is below one, the effects of older shocks get smaller. With independent mean-zero shocks of constant finite variance, a stationary regime exists. To start in that regime, the initial value must have the appropriate distribution. Starting from a fixed arbitrary value can give an adjustment period.

The next slide distinguishes this condition from strict stationarity, which concerns the full joint distribution. We use covariance stationarity for the calculations in this lesson.

Covariance stationary: stable finite mean/variance and lag-dependent covariance.

AR(1) stationary regime requires \(|\rho|<1\) and suitable innovations/initialization.

Strict stationarity concerns full joint distributions.

### 06. Solve for the variance at a stable distribution

Use the previous equation. Innovations are independent of the past with variance 4. Suppose the outcome variance is a constant \(V\).

A constant adds no variance. Multiplying the previous outcome by 0.6 multiplies its variance by 0.36.

Write the variance equation. Why may we omit a cross term here?

**Solution**

Independence makes the covariance zero. Thus \(V=0.36V+4\), giving \(V=6.25\). The innovation variance and the outcome variance differ.

### 07. How fast does correlation fade?

For the stationary process, take the covariance of the current equation with last period’s outcome.

The innovation is independent of the past. The lag-one covariance is \(0.6V\).

Divide by the common variance and repeat for two and five lags.

**Solution**

The correlations are 0.6, 0.36 and about 0.078. A persistent process can still lose most of its linear association over a sufficiently long interval.

### 08. Strict and covariance stationarity make different distributional claims

Moment statements require the corresponding moments to exist.

Strict stationarity means that every finite collection of observations has the same joint distribution after a common shift in its dates. Covariance stationarity asks only for a constant finite mean and variance, and for covariance between dates to depend on their distance rather than their calendar location.

In the notation, gamma of h denotes covariance between observations h periods apart. Gamma of zero is the variance. Strict stationarity with finite second moments implies covariance stationarity. Without those moments, the mean and variance may not even exist. Neither definition alone supplies every dependence condition needed for a central limit theorem. In an applied model with deterministic trends or seasonal terms, the relevant stability claim may concern the remaining process after those terms have been accounted for.

Strict stationarity means \((Y_{t_1},\ldots,Y_{t_m})\) and \((Y_{t_1+h},\ldots,Y_{t_m+h})\) have the same distribution for every choice of dates and shift \(h\).

\(\begin{aligned}E[Y_t]&=\mu\\[2pt]\operatorname{Var}(Y_t)&=\gamma(0)<\infty\\[2pt]\operatorname{Cov}(Y_t,Y_{t-h})&=\gamma(h)\end{aligned}\)

The three moment conditions define covariance stationarity. Check weak dependence separately.

### 09. Can the first two moments hide change?

Independent draws alternate between two distributions. Odd dates give \(-1\) or 1 equally often. Even dates give \(-2,0,2\) with probabilities \(1/8,3/4,1/8\).

Compute both means, both variances and the covariance across different dates.

Does shifting the dates by one preserve the full distribution?

**Solution**

The means are zero, variances one and cross-date covariances zero. But zero occurs only on even dates. Covariance stationarity therefore need not imply strict stationarity.

### 10. A moving-average example makes shared shocks visible

This moving average combines today’s and yesterday’s shocks. It is a model of the series, distinct from smoothing observed values.

A moving average process of order one uses two shocks at each date. Add today's shock to theta times yesterday's shock. This is called M A one. Assume the shocks are independent with mean zero and variance sigma squared.

The process variance is one plus theta squared, multiplied by sigma squared. That is gamma of zero. Gamma of h is the covariance of observations h dates apart. Today and tomorrow share today's shock. Its weight is one today and theta tomorrow, so gamma of one is theta times sigma squared. At gaps of two or more dates, there is no shared shock and the covariance is zero.

Take theta equal to one half and set the shock variance to one. In the first row, today's value uses all of today's shock and half of yesterday's. Its variance is one plus one quarter. Now look at tomorrow. The two rows share today's shock. The first uses the full shock and the second uses half. The covariance is one half. Divide by the common variance of one point two five to get a correlation of zero point four. Move the second row one more day. No shock appears in both rows, so the covariance is zero. Rho of h denotes correlation at a stated gap here. The earlier autoregression used rho for the coefficient on the previous outcome.

\(Y_t=e_t+\theta e_{t-1}\), with iid mean-zero shocks of variance \(\sigma^2\).

\(\begin{aligned}\gamma(0)&=(1+\theta^2)\sigma^2\\[2pt]\gamma(1)&=\theta\sigma^2\\[2pt]\gamma(h)&=0\quad\text{for } |h|\ge 2\end{aligned}\)

At \(\theta=0.5,\sigma^2=1\): \(\rho(1)=0.5/1.25=0.4\).

### 11. What do adjacent moving averages share?

Let \(Y_t=e_t+0.5e_{t-1}\) with independent mean-zero shocks of variance 4.

Write \(Y_{t-1}=e_{t-1}+0.5e_{t-2}\). Circle the repeated shock.

Compute the covariance and divide by the common variance.

**Solution**

Only \(e_{t-1}\) appears in both. Its contribution is \(0.5(4)=2\). Each outcome has variance \(4+0.25(4)=5\), so their correlation is 0.4.

### 12. What happens two dates apart?

Write \(Y_{t-2}=e_{t-2}+0.5e_{t-3}\) beside \(Y_t=e_t+0.5e_{t-1}\).

Compare the sets of shocks with those in the previous calculation.

Would an autoregression with lag-one correlation 0.4 have the same lag-two correlation?

**Solution**

The moving average has independent shock sets at this distance, so correlation is zero. A stationary first-order autoregression with that lag-one correlation gives \(0.4^2=0.16\).

### 13. A unit root does not let shocks fade in the usual way

A random walk accumulates innovations.

Set the autoregressive coefficient to one and the intercept to zero. Each date's level is the previous level plus a new shock. This is a random walk. The coefficient of one is the unit root in this model.

Start at zero and add one to today's shock while holding the other shocks fixed. Today's level rises by one. Tomorrow starts from that higher level, so the difference remains one. Starting from zero, the level at date t is the sum of t shocks. If the shocks are independent with variance sigma squared, the level variance is t times sigma squared. That growing spread violates covariance stationarity.

Compare two responses to one extra unit of shock. After one period, the stable process retains sixty percent of the shock. After four periods, it retains about thirteen percent. After eight, less than two percent remains. The random walk keeps the full increase throughout.

Subtract the previous level from the current one. The first difference equals the new shock in this model. Differencing removes the accumulated level here and changes what we study from a level to a change.

Random walk: \(Y_t=Y_{t-1}+\varepsilon_t\)

If \(Y_0=0\), \(\operatorname{Var}(Y_t)=t\sigma^2\)

\(\Delta Y_t=\varepsilon_t\)

### 14. Does a gap between two economies disappear?

Let \(g_h\) denote their difference after \(h\) periods. Hold all future innovations identical across economies.

Start two economies one unit apart and give them exactly the same future shocks.

If half the gap survives each period, the gap falls to one half and then one quarter.

With a unit root, the initial gap survives intact.

Start with \(g_0=1\). The common shocks cancel in the difference.

With persistence 0.5 the next gaps are \(0.5\) and \(0.25\).

With persistence 1 every future gap stays at 1.

### 15. Why does a random walk spread out?

Start at zero and add independent mean-zero shocks with variance 4. After \(t\) periods the outcome is the sum of \(t\) shocks.

Calculate the variance after 1, 4 and 25 periods.

What changes if we use the first difference of this particular series?

Periods | 1 | 4 | 25
--- | --- | --- | ---
Variance | ? | ? | ?
Standard deviation | ? | ? | ?

**Solution**

Periods | 1 | 4 | 25
--- | --- | --- | ---
Variance | 4 | 16 | 100
Standard deviation | 2 | 4 | 10

The variances are 4, 16 and 100. The first difference is the new shock, with variance 4. The level has no constant variance.

### 16. A permanent input change can be amplified by outcome persistence

Use \(Y_t=a+\rho Y_{t-1}+\beta X_t+\varepsilon_t\) with \(|\rho|<1\). Here \(\Delta Y_h\) compares two paths at the same date.

Now add a current input to the autoregression, with input coefficient 0.2 and rho equal to 0.6. In Week Nine we added input slopes. Now each outcome also feeds into the next one. Compare two paths at the same date. Raise the input by one permanently, hold other inputs and innovations fixed, and start both paths at the same previous outcome. The fitted difference is 0.2 immediately. Next it is 0.6 times 0.2 plus 0.2, or 0.32. After that it is 0.392.

As the path settles, the same long-run difference appears on both sides of the recursion. Call it delta Y. Then delta Y equals 0.6 times delta Y plus 0.2. Solving gives 0.5. More generally, the stable long-run multiplier is beta divided by one minus rho. This argument needs stability and a permanent input path. It is different from summing only the directly included input-lag coefficients.

At horizon \(h\), \(\Delta Y_h\) is the gap between the policy path and the baseline path. Both start at the same value.

\(\Delta Y_h=0.6\Delta Y_{h-1}+0.2:\quad 0.20,0.32,0.392,\ldots\)

Long-run gap: \(\Delta Y=0.6\Delta Y+0.2\Rightarrow\Delta Y=0.5\), using \(\beta/(1-\rho)\) in the stable model.

### 17. Why does a permanent input have a larger response?

Each period a sustained input change adds 0.2. The model retains 60 percent of the previous gap.

After three periods the gap is \(0.2(1+0.6+0.6^2)\).

Compare with the gap after three periods for a single initial input change.

Period | 1 | 2 | 3
--- | --- | --- | ---
Sustained | 0.2 | ? | ?
Once | 0.2 | ? | ?

**Solution**

Period | 1 | 2 | 3
--- | --- | --- | ---
Sustained | 0.2 | 0.32 | 0.392
Once | 0.2 | 0.12 | 0.072

The sustained change gives 0.392. A single change contributes only \(0.2(0.6)^2=0.072\) at the third date.

### 18. Inspect persistence in the accident model

The fitted lag is a conditional association.

First read the command. We predict log accidents using last month's value, a time trend and month indicators. The lagged log accident coefficient is about zero point six eight. Its standard error is about zero point zero eight. This standard error allows unequal error variances and dependence over time. That is what the letters H A C refer to. Later we add the laws and economic conditions. Watch how the coefficient changes when we change the comparison.

This estimate does not prove that errors are independent or that every other regressor is exogenous. If omitted persistent errors are related to lagged accidents, coefficient consistency can be threatened. The result should motivate a careful dynamic specification and residual analysis. The next serial-correlation lesson separates those model questions from the covariance adjustment used here.

```text
. newey logacc L.logacc trend i.month, lag(4)

------------------------------------------------------------------------------
             |             Newey–West
      logacc | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
      logacc |
         L1. |   .6783359   .0825587     8.22   0.000     .5143906    .8422811
             |
       trend |   .0009218   .0002548     3.62   0.000     .0004158    .0014278
             |
       _cons |   3.276324   .8753799     3.74   0.000     1.537993    5.014655
------------------------------------------------------------------------------
```

### 19. What does a coefficient very close to one imply?

Two fitted autoregressions give persistence values 0.95 and 0.99. The immediate input response is 0.2 in each.

Assume for this exercise that both are stable equations and the input stays higher.

Compute the two implied long-run differences. Why report uncertainty about persistence?

**Solution**

The differences are \(0.2/0.05=4\) and \(0.2/0.01=20\). Small estimation errors near one can produce very large changes in a long-run calculation.

### 20. Differencing changes the target relationship

Monthly growth in percent is \(100[\exp(\Delta\log Y_t)-1]\), approximately \(100\Delta\log Y_t\) for small changes.

For the simple random walk, first differencing leaves the innovation. For other processes, differencing may produce a more stable series, but it can also remove useful level information or introduce additional dependence. It is not a universal instruction to difference every variable.

A level relationship and a relationship between changes answer different empirical questions. If studying monthly percentage growth, a difference of natural logs is approximately a growth rate. State why the transformed outcome is appropriate and which long-run question is no longer being estimated directly. Transformation should follow the data process and research target.

For the simple random walk, first differencing leaves the innovation.

A level relationship and a relationship between changes answer different empirical questions.

### 21. What if we difference a series that was already unpredictable?

Let \(Y_t=e_t\) be independent mean-zero noise with variance 1. The difference is \(e_t-e_{t-1}\).

Write the previous difference and identify the shock shared with opposite signs.

Compute the lag-one covariance and correlation of the differences.

**Solution**

The covariance is \(-1\). Each difference has variance 2, so correlation is \(-0.5\). Differencing can introduce dependence.

### 22. Unrelated trending series can appear related

A stochastic trend builds up as random shocks accumulate. A deterministic trend follows a fixed calendar rule.

Two independent series with accumulating random shocks can produce a striking regression fit in levels even without an economic relationship. This is the spurious-regression concern: familiar t statistics and fit measures can look persuasive when the series do not satisfy the usual regression asymptotics.

Inspect time plots and model the source of persistence before interpreting a slope. A common deterministic trend, a trend built from accumulated random changes and stable fluctuations require different treatments. The purpose is not to reject all level regressions, but to establish why the selected equation and inference are justified for the histories being compared.

Two independent series with accumulating random shocks can produce a striking regression fit in levels even without an economic relationship.

Inspect time plots and model the source of persistence before interpreting a slope.

### 23. Trending regression

Would the two series still move together after accounting for their separate trends?

Two unrelated series both rise over time and produce a high \(R^2\) when regressed on each other. What should you do before interpreting the slope?

A high fit can come from unrelated persistent paths. Ask whether the regression errors and reference approximation satisfy the needed conditions.

**Practice:** Two unrelated series both rise over time and produce a high \(R^2\) when regressed on each other. What should you do before interpreting the slope?

### 24. Trending regression: explanation

A high share of explained variation can reflect two unrelated trends.

Inspect their time plots and consider deterministic trends, stochastic trends and stationarity. A high \(R^2\) does not establish a meaningful relationship. Choose a specification and inference procedure justified by the series' properties. Differencing every series automatically is also not a substitute for reasoning.

Inspect their time plots and consider deterministic trends, stochastic trends and stationarity. A high \(R^2\) does not establish a meaningful relationship. Choose a specification and inference procedure justified by the series' properties. Differencing every series automatically is also not a substitute for reasoning.

### 25. Weak dependence concerns information far apart in time

How much information would a hundred copies of one random draw give us?

In the stable AR example, an innovation's contribution is multiplied by 0.6 at each additional date. Far-apart observations therefore share less of the same old innovation. This fading connection motivates weak dependence: sufficiently distant observations are related weakly enough for the averaging and limit arguments being used.

Now draw one random number and record that same number every month. This series is stationary because its distribution stays the same over time. Yet a hundred copies tell us only what the first draw was. This is why we need a separate condition on dependence.

With weak dependence, observations far enough apart share little information in the sense required for the limit result.

The repeated draw has the same distribution every month, but every observation equals the first. Its time average is still that single draw.

[Simulate dependent observations](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=11&mode=class&page=25&v=04f661a89d85). Keep the sample size fixed and raise persistence. Observe how the distribution of the sample mean changes. Then try a longer series at the same persistence.

### 26. Is a constant distribution enough for averaging?

Draw one random value \(A\) for the whole economy and repeat it every month. Assume \(E[A]=0\) and positive finite variance.

Every date has the same distribution. The sample mean equals \(A\) for every sample length.

Does the sample mean approach zero as we collect more months?

**Solution**

Generally it does not. This strictly stationary process keeps dependence at all distances. A law of large numbers needs an additional condition that allows averages to stabilise.

### 27. Can a long series reveal the slope?

For \(T\) months let \(Y_t=\alpha+\beta X_t+u_t\). Bars are sample means. A long sample can help even when strict exogeneity fails.

Can we learn a slope from a long series even if strict exogeneity fails? Think of today's accident count. Today's surprise enters tomorrow's lagged predictor. Holding the entire predictor path fixed can therefore reveal information about today's error.

For a simple stationary example, let Y be the outcome and X the input. Alpha is the intercept, beta the slope and u the error. Assume a zero mean error, zero covariance between today's input and today's error, and positive input variance. Suppose the relevant sample averages settle at their population values.

Subtract the true slope from the fitted slope. The numerator measures how the input and error move together. It approaches zero. The denominator measures input variation. It approaches a positive number. The ratio therefore approaches zero. That is consistency. The estimate can still be biased in a short sample.

Use a stationary example with finite second moments, \(E[u_t]=E[X_tu_t]=0\) and \(\operatorname{Var}(X_t)>0\).

Assume the law of large numbers holds for these sample moments.

\(\widehat\beta-\beta=\dfrac{T^{-1}\sum_t(X_t-\bar X)u_t}{T^{-1}\sum_t(X_t-\bar X)^2}\)

The top approaches zero and the bottom a positive number. Hence \(\widehat\beta\xrightarrow{p}\beta\).

[Simulate a long series](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=11&mode=class&page=27&v=04f661a89d85). When will more months help you learn the slope?

**Practice:** For two months with variance 1 each and covariance 0.5, what is the variance of their average? Count both orders of the pair.

**Explanation:** \((1+1+2(0.5))/4=0.75\). Independence would give 0.50.

### 28. Which condition identifies the slope in a long series?

Suppose the numerator and denominator averages converge, but \(E[X_tu_t]=0.6\), \(E[u_t]=0\) and \(\operatorname{Var}(X_t)=3\).

Substitute these moments into the slope-error ratio.

Would a longer series or a different standard error repair the gap?

**Solution**

The limiting slope differs from the target by \(0.6/3=0.2\). A longer history can estimate that difference more precisely. The source of correlation must be addressed.

### 29. Which months contribute to uncertainty?

Let \(h\) count months between observations. Assume a joint central limit theorem for the relevant averages and a finite sum of absolute autocovariances.

Subtract the population mean from the input and multiply by the error. Call this month's contribution small s. Let Q be input variance and T the number of months.

The long run variance, capital S, counts the variance of one contribution plus twice the sum of its covariances with earlier contributions. The letter h counts the months between the two contributions. A lag of one compares neighboring months. Why twice? Each pair enters in both orders.

Try a variance of one, a covariance of point two for adjacent months and zero at all longer gaps. What does that give for capital S? Start with one. Add twice zero point two. The long run variance is one point four. Adjacent months carry some of the same news.

Assume the absolute covariances have a finite sum and a time series central limit theorem applies. Multiply the slope error by the square root of T. Its distribution approaches a normal distribution with variance S divided by Q squared. A regression with a trend or policy break needs a separate argument.

Monthly contribution \(s_t=(X_t-E[X_t])u_t\). Write \(Q=\operatorname{Var}(X_t)\).

Long-run variance \(S=\operatorname{Var}(s_t)+2\sum_{h=1}^{\infty}\operatorname{Cov}(s_t,s_{t-h})\) For variance 1 and only adjacent covariance 0.2, \(S=1+2(0.2)=1.4\).

\(\sqrt{T}(\widehat\beta-\beta)\xrightarrow{d}N(0,S/Q^2)\)

Check assumptions separately for a trend or policy break.

[Compare sampling distributions](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=11&mode=class&page=29&v=04f661a89d85). Raise persistence and then increase the number of months.

### 30. Count both directions in the covariance sum

A monthly contribution has variance 2, lag-one covariance 0.3 and lag-two covariance \(-0.1\). More distant covariances vanish.

In a long series each positive lag has a matching negative lag.

Compute the long-run variance. How would using only the variance at one date change the result?

**Solution**

It is \(2+2(0.3-0.1)=2.4\). Using only 2 would miss a net positive contribution from dependence.

### 31. Dynamic completeness is a conditional-mean claim

Past information should not predict the remaining mean error.

Imagine that you have used the included variables to predict the average accident count for a month. Would earlier travel or enforcement data improve that prediction? A model is dynamically complete relative to a stated set of information when the remaining history in that set adds no mean prediction. The condition depends on which information is available.

Adding the previous outcome might capture omitted history. It also changes the comparison we fit. If earlier shocks remain related to the current error, the lagged outcome may carry some of that relationship into the regressors. Check timing and the mean restriction before choosing the lag.

A residual pattern can tell you where to investigate. The next slide states the conditional-mean restriction precisely so we can see what a residual diagnostic can address.

Dynamic completeness: omitted history adds no conditional-mean prediction for the stated information set.

A lagged outcome changes both the comparison and the needed assumptions.

### 32. Can a missing lag generate predictable residuals?

Suppose \(Y_t=0.5X_t+0.3X_{t-1}+e_t\), where inputs are independent across dates with mean zero and independent of the noise.

Predict using only \(0.5X_t\).

If yesterday’s input was 10, what is the expected error given both inputs?

**Solution**

The remaining error is \(0.3X_{t-1}+e_t\). Given yesterday’s input it has mean 3. A forecast using that information could do better.

### 33. Define the information set before calling an error an innovation

First choose a prediction rule \(m_t\). Then ask whether the full information set \(I_t\) improves on it.

Let I t denote the information available for predicting the current outcome: the included current inputs and the relevant past observations. A dynamically complete conditional-mean model satisfies E of Y t given I t equals the stated mean m t. Its error is Y t minus m t, so its conditional mean given I t is zero. An error with this mean-unpredictability property is called an innovation relative to that information set.

If past errors are measurable from the past information and the needed moments exist, this restriction implies zero covariance with past errors. The reverse does not generally hold. A failed serial-correlation rejection also does not prove that no useful nonlinear or omitted predictor remains. When new lags are added, verify their timing and reassess the comparison rather than declaring dynamic completeness automatically restored.

For the proposed mean \(m_t\), dynamic completeness requires \(m_t=E[Y_t\mid I_t]\).

\(u_t=Y_t-m_t\Rightarrow E[u_t\mid I_t]=0\).

Mean unpredictability, zero autocovariance and a diagnostic test result are distinct.

### 34. Does zero serial correlation establish a complete mean?

Keep the omitted-lag example with independent inputs and independent noise at all dates.

Consecutive forecast errors now use different input draws and different noise draws.

Can the errors be serially uncorrelated while yesterday’s input still predicts today’s error?

**Solution**

Yes. Past errors alone miss information carried by the past input. A residual correlation check cannot certify that every useful predictor has been included.

### 35. Fit a dynamic conditional mean in the same monthly data

Start with the persistence block in lab_10.do. Both equations include lagged log accidents. Reimport traffic.csv and declare the monthly date.

Using traffic.csv, fit the model in the dynamic block of overleaf_technical.do with four-month Newey–West covariance. State the estimation dates, interpret the lagged log-accident coefficient, and explain why its estimated value does not prove stationarity or dynamic completeness. Save your commands, log and output.

**Practice:** Using traffic.csv, fit the model in the dynamic block of overleaf_technical.do with four-month Newey–West covariance. State the estimation dates, interpret the lagged log-accident coefficient, and explain why its estimated value does not prove stationarity or dynamic completeness. Save your commands, log and output. Compare the earlier lag slope on the same dates. Which inputs now stay fixed?

### 36. Fit a dynamic conditional mean in the same monthly data: explanation

A lagged outcome requires an earlier observation.

Both accident models use the same one hundred and seven months and four month covariance window. The lag coefficient falls from about zero point six eight to zero point three three when we also hold unemployment, laws and weekend counts fixed.

Locally, one percent more accidents last month corresponds to about zero point three three percent more in this month's exponentiated fit. That is a conditional comparison. If persistent shocks are missing, last month's outcome may be correlated with this month's error. Changing the standard error cannot solve that problem. Neither fitted coefficient proves stationarity.

February 1981 through December 1989: 107 months.

Calendar controls only. Lag slope \(0.678336\).

Add laws, unemployment and weekend counts. Lag slope \(0.332658\), four-month Newey–West SE \(0.107125\).

A fitted coefficient in the stable range does not prove stationarity or dynamic completeness.

### 37. Choose a forecast that could really have been made

A model predicts March collisions using March unemployment, which is released in April.

At the end of February, list which quantities are actually known.

How would you change the forecasting comparison?

**Solution**

Use the latest published unemployment or a forecast available at the cutoff. A fit using realised March unemployment answers a different question. Check release dates as well as observation dates.

### 38. Add a lagged outcome with its timing made explicit

With trend and month controls the lag slope was 0.678. Adding the laws, unemployment and the weekend measure gives 0.333.

The dynamic accident fit adds last month's log accidents to the controls used earlier. Its lagged-outcome coefficient is 0.333, and its seat-belt-law coefficient is 0.065. The model uses 107 observations because the earliest month lacks a lag.

The law coefficient now describes a comparison at fixed previous accidents as well as the other controls. Its movement need not be a pure correction to the same target. Interpret it with the dynamic equation and consider whether the remaining error can be related to the lagged outcome. The command alone cannot establish that the new specification is dynamically complete.

```text
. newey logacc L.logacc trend i.month unem spdlaw beltlaw wkends, lag(4)

------------------------------------------------------------------------------
             |             Newey–West
      logacc | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
      logacc |
         L1. |   .3326578   .1071252     3.11   0.003     .1198023    .5455133
             |
       trend |   .0008893   .0002853     3.12   0.002     .0003223    .0014562
             |
        unem |  -.0125834   .0044189    -2.85   0.005    -.0213638   -.0038031
      spdlaw |  -.0414191   .0141509    -2.93   0.004    -.0695366   -.0133016
     beltlaw |   .0652123   .0154671     4.22   0.000     .0344794    .0959452
      wkends |   .0032099    .002814     1.14   0.257    -.0023815    .0088014
       _cons |   7.018421   1.156725     6.07   0.000     4.720033    9.316809
------------------------------------------------------------------------------
```

### 39. Which prediction errors would you save?

Compare a static accident equation with one using the previous outcome.

Start both evaluations on the first common date and update each fit only with information then available.

What would go wrong if the first model used extra quiet months?

**Solution**

A lower average error could reflect the easier dates. Compare errors for the same forecast targets, horizon and information dates.

### 40. From dynamic completeness to serial-correlation diagnosis

An autoregressive model uses past outcomes, while a distributed-lag model describes the time pattern of an input. Stability and appropriate moment conditions are needed before turning those coefficients into long-run statements.

We next inspect what the fitted errors still remember across dates. Residual correlation can diagnose missing dynamics or a dependent error process, but a test result must be interpreted together with the regressors and the economic model.

From dynamic completeness to serial-correlation diagnosis

## Appendix

Further examples, practice and technical derivations for study after class.

### 41. AR long run

In the new steady state, how does the change this period compare with the change last period?

For \(Y_t=a+0.6Y_{t-1}+0.2X_t+e_t\), what is the long-run response to a permanent unit increase in x under a stable model?

Write the recursion for the difference between two paths. In a stable long run, solve for the same level difference on both sides.

**Practice:** For \(Y_t=a+0.6Y_{t-1}+0.2X_t+e_t\), what is the long-run response to a permanent unit increase in x under a stable model?

### 42. AR long run: explanation

A permanent increase adds a new response each period while earlier responses fade.

What keeps the difference at its new level? Each period carries forward sixty percent of the previous difference. That leaves forty percent to replace. The permanent input increase adds two tenths each period. At the new steady state, forty percent of the gap must equal two tenths. Divide zero point two by zero point four to get zero point five. This calculation assumes a stable model, an exogenous permanent input increase and no change in the other determinants.

The steady-state change solves \(\Delta Y=0.6\Delta Y+0.2\), so \(\Delta Y=0.2/(1-0.6)=0.5\). This calculation assumes a stable dynamic relation and an exogenous permanent x change with other determinants fixed.

## Worked example · How much of a shock survives?

A surprise raises a monthly outcome by 8 units. Each month half of the previous deviation carries forward. Hold all subsequent shocks equal across the two paths.

After two months, how far apart are the paths?

Half the shock survives each month. After two months a quarter remains, even though the original shock happened only once.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=11&slide=2&v=04f661a89d85&study=d4982f7d7137#example)
