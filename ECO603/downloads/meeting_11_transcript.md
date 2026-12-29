# 11. Time series: stationarity, persistence and dynamic completeness

Use persistence and stationarity to decide what a fitted time-series relationship describes.

## Full class

### 01. When is a persistent time series stable enough for the model?

> **Week 10**  One price returned to trend after a surprise. The other kept the change.  
> **Next**  How much of a one-time shock carries into each new period?  

Last week one price returned to its trend while another kept a surprise forever. Now imagine a storm that closes a road. How long might the accident count stay unusually high?

Compare two months after the same storm. The rain has stopped, but traffic is still using a detour. Would we expect accidents to return to normal immediately?

The length of time a surprise continues to matter is called persistence. Imagine two paths with the same later events. Only one has the storm. Follow the gap between them.

Suppose we expect ten extra accidents this month and half the gap remains each month. Next month the gap is five. A month later it is two and a half. An average across possible outcomes can be a fraction even though each accident count is a whole number.

To describe this pattern, we can use the previous accident count to help predict the current one. A model that uses past values of the outcome itself is called autoregressive. Let us see where the fraction one half goes in the equation.

Persistence describes how long a surprise matters. Compare two otherwise identical paths, one with the storm and one without.

Suppose the storm adds 10 accidents this month and half the gap remains each month. The next two gaps are 5 and 2.5 in expected counts.

An autoregressive model uses past values of the outcome to predict its current value. Can it describe the shrinking gap?

**Practice:** What if all ten extra accidents were still expected one month later? Which fraction of the initial gap would remain?

**Explanation:** The fraction is one. One month of data alone cannot tell us whether the gap will last forever.

### 02. An AR(1) model carries the outcome forward

> **Previous**  Persistence tells us how long a shock affects later outcomes.  
> **Next**  What mean can the process sustain from one date to the next?  

A first-order autoregression, AR(1), uses the previous outcome. The intercept is \(a\). The carryover fraction \(\rho\) is 0.6 in this example. An innovation \(\varepsilon_t\) is a fresh shock with mean zero given the past.

An autoregressive model predicts a series using its own earlier values. Order one means that the immediately preceding outcome enters. In the equation, a is an intercept, rho is the coefficient carrying yesterday's level into today, and epsilon is a new innovation: an unexpected disturbance with mean zero given the earlier history.

Set rho to 0.6 and give the series a one-unit innovation, holding later innovations fixed. Its level difference is one immediately, 0.6 next period, 0.36 after that and progressively smaller values later. Contrast rho equal to one: the difference remains one at every later date. The first process forgets the original innovation, while the second keeps it. These paths give an intuitive basis for the stability and stationarity definitions that follow.

\(Y_t=a+\rho Y_{t-1}+\varepsilon_t\)

One innovation with \(\rho=0.6\): \(1,0.6,0.36,0.216,\ldots\)

**Practice:** Compare two paths with the same later shocks. A surprise opens a gap of 5 today. With a carryover fraction of 0.6, what gaps remain over the next two dates?

**Explanation:** The next gap is \(0.6(5)=3\). One period later it is \(0.6(3)=1.8\). These are differences between paths, not predicted levels.

### 03. What does a long-run mean have to satisfy?

> **Previous**  With a lag coefficient of 0.6, each period retains 60% of the last effect.  
> **Next**  What happens if a surprise pushes the outcome from 5 to 7?  

Consider \(Y_t=2+0.6Y_{t-1}+\varepsilon_t\) with mean-zero innovations. Suppose the mean is the same at both dates.

Call the common mean \(m\). Average both sides of the equation.

Solve for \(m\). Would a process starting at zero already have that mean?

**Solution**

The equation \(m=2+0.6m\) gives \(m=5\). Starting at zero gives a mean of 2 after one step. Approaching a stable mean differs from having the same mean at every date.

### 04. Trace a surprise around that mean

> **Previous**  The stable mean is 5, but a process that starts at zero takes time to get there.  
> **Next**  How do we measure whether high sales tend to follow high sales?  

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

### 05. Pair a month with the next month

> **Previous**  After two periods, 36% of the original gap remains.  
> **Next**  Which features must stay stable when we shift the observation dates?  

How do we measure whether high sales tend to follow high sales?

Suppose this month's sales are above their mean. Are next month's sales also likely to be above theirs? Multiply the two deviations. The same sign gives a positive product and opposite signs give a negative product. The expected product measures covariance across dates. For one series, we call it autocovariance. The distance between the dates is the lag.

Take each month’s deviation from its mean. Multiply the deviations at two dates.

The average product in the population is their covariance. For the same series at different dates, this is autocovariance. The lag is the gap between dates.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=11&mode=class&page=5&v=9f05888e8466).

**Practice:** Sales are 2 above the mean and then 3 below it. What does this pair contribute to the lag-one average?

**Explanation:** The product is \(2(-3)=-6\). A single pair does not determine the population covariance.

### 06. Stationarity describes stable statistical features

> **Previous**  Autocovariance measures how deviations in one series move together across dates.  
> **Next**  How much variation comes from past outcomes and how much from new shocks?  

When can we use January and February to learn about the link between June and July? Both pairs are one month apart. First remove any predictable seasonal pattern.

Can we pool evidence from different parts of a calendar? Think of the deviations left after accounting for predictable seasonal differences.

Covariance stationarity says that the mean and variance stay fixed and finite. The covariance between January and February must match the covariance between June and July because both pairs are one month apart. The actual observations can be quite different.

In our autoregression, shocks fade when the absolute value of the carryover coefficient is below one. But suppose we start every simulation at exactly zero. The starting variance is zero. After a random shock the variance is positive. For stability from the start, draw the initial value from the stable distribution, independently of future shocks.

Strict stationarity asks for more than a check of these summaries. Would shifting the dates preserve the whole joint distribution? We will compare the two definitions directly.

Covariance stationarity means a constant finite mean and variance. Covariance between dates depends only on their distance apart.

For an AR(1) with \(\lvert\rho\rvert<1\) and independent, identically distributed innovations of finite variance, start in the stable distribution. A fixed starting value can leave an adjustment period.

Strict stationarity asks whether shifting all the dates together preserves the entire joint distribution.

**Practice:** If the covariance between adjacent dates is positive, can the series still be covariance stationary?

**Explanation:** Yes. Adjacent dates may be correlated. Their covariance must be the same wherever we place the pair, and the other stability conditions must hold.

### 07. Solve for the variance at a stable distribution

> **Previous**  The mean and variance stay fixed, and covariance depends only on the gap in time.  
> **Next**  How closely related are outcomes five periods apart?  

Return to \(Y_t=2+0.6Y_{t-1}+\varepsilon_t\). The new shock is independent of the past and has variance 4. Assume the outcome has constant variance \(V\).

A constant adds no variance. Multiplying the previous outcome by 0.6 multiplies its variance by 0.36.

Write the variance equation. Why may we omit a cross term here?

**Solution**

Independence makes the covariance zero. Thus \(V=0.36V+4\), giving \(V=6.25\). The innovation variance and the outcome variance differ.

### 08. How fast does correlation fade?

> **Previous**  With a lag coefficient of 0.6 and shock variance 4, the stable variance is 6.25.  
> **Next**  What else must stay the same for strict stationarity?  

Keep the same stationary model. Take the covariance of \(Y_t\) with \(Y_{t-1}\). The new shock is independent of past outcomes.

The innovation is independent of the past. The lag-one covariance is \(0.6V\).

Divide by the common variance and repeat for two and five lags.

**Solution**

The correlations are 0.6, 0.36 and about 0.078. A persistent process can still lose most of its linear association over a sufficiently long interval.

### 09. Strict and covariance stationarity make different distributional claims

> **Previous**  In this model, each extra period multiplies the correlation by 0.6.  
> **Next**  Can the distribution change while means and covariances stay the same?  

Compare the joint distribution for January and March with February and April. Both dates moved one month. Strict stationarity requires this match for any collection and shift. Means and covariances describe only part of that distribution.

Strict stationarity means that every finite collection of observations has the same joint distribution after a common shift in its dates. Covariance stationarity asks only for a constant finite mean and variance, and for covariance between dates to depend on their distance rather than their calendar location.

In the notation, gamma of h denotes covariance between observations h periods apart. Gamma of zero is the variance. Strict stationarity with finite second moments implies covariance stationarity. Without those moments, the mean and variance may not even exist. Neither definition alone supplies every dependence condition needed for a central limit theorem. In an applied model with deterministic trends or seasonal terms, the relevant stability claim may concern the remaining process after those terms have been accounted for.

Strict stationarity means \((Y_{t_1},\ldots,Y_{t_m})\) and \((Y_{t_1+h},\ldots,Y_{t_m+h})\) have the same distribution for every choice of dates and shift \(h\).

\(\begin{aligned}E[Y_t]&=\mu\\[2pt]\operatorname{Var}(Y_t)&=\gamma(0)<\infty\\[2pt]\operatorname{Cov}(Y_t,Y_{t-h})&=\gamma(h)\end{aligned}\)

The three moment conditions define covariance stationarity. Check weak dependence separately.

### 10. Can the first two moments hide change?

> **Previous**  Shifting all dates together must preserve the entire joint distribution.  
> **Next**  How can neighboring outcomes share a shock without a lagged outcome?  

Independent draws alternate between two distributions. Odd dates give \(-1\) or 1 equally often. Even dates give \(-2,0,2\) with probabilities \(1/8,3/4,1/8\).

Compute both means, both variances and the covariance across different dates.

Does shifting the dates by one preserve the full distribution?

**Solution**

The means are zero, variances one and cross-date covariances zero. But zero occurs only on even dates. Covariance stationarity therefore need not imply strict stationarity.

### 11. A moving-average example makes shared shocks visible

> **Previous**  Only even dates can yield zero, although both sets of dates have variance one.  
> **Next**  How does the shared shock determine the correlation between neighbors?  

Today combines a fresh shock \(e_t\) with yesterday’s shock \(e_{t-1}\) weighted by \(\theta\). Yesterday’s outcome also contains \(e_{t-1}\). That shared shock creates covariance.

A moving average process of order one uses two shocks at each date. Add today's shock to theta times yesterday's shock. This is called M A one. Assume the shocks are independent with mean zero and variance sigma squared.

The process variance is one plus theta squared, multiplied by sigma squared. That is gamma of zero. Gamma of h is the covariance of observations h dates apart. Today and tomorrow share today's shock. Its weight is one today and theta tomorrow, so gamma of one is theta times sigma squared. At gaps of two or more dates, there is no shared shock and the covariance is zero.

Take theta equal to one half and set the shock variance to one. In the first row, today's value uses all of today's shock and half of yesterday's. Its variance is one plus one quarter. Now look at tomorrow. The two rows share today's shock. The first uses the full shock and the second uses half. The covariance is one half. Divide by the common variance of one point two five to get a correlation of zero point four. Move the second row one more day. No shock appears in both rows, so the covariance is zero. Rho of h denotes correlation at a stated gap here. The earlier autoregression used rho for the coefficient on the previous outcome.

\(Y_t=e_t+\theta e_{t-1}\), with iid mean-zero shocks of variance \(\sigma^2\).

\(\begin{aligned}\gamma(0)&=(1+\theta^2)\sigma^2\\[2pt]\gamma(1)&=\theta\sigma^2\\[2pt]\gamma(h)&=0\quad\text{for } |h|\ge 2\end{aligned}\)

At \(\theta=0.5,\sigma^2=1\): \(\rho(1)=0.5/1.25=0.4\). Here \(\gamma(h)\) is covariance at lag \(h\) and \(\rho(1)\) is the correlation one period apart.

### 12. What do adjacent moving averages share?

> **Previous**  In this moving average, yesterday’s shock enters both outcomes.  
> **Next**  Can two models agree at one lag and disagree at two?  

Keep the previous shock’s weight at 0.5 but raise the shock variance from 1 to 4. The shocks in \(Y_t=e_t+0.5e_{t-1}\) are independent with mean zero.

Write \(Y_{t-1}=e_{t-1}+0.5e_{t-2}\). Circle the repeated shock.

Compute the covariance and divide by the common variance.

**Solution**

Only \(e_{t-1}\) appears in both. Its contribution is \(0.5(4)=2\). Each outcome has variance \(4+0.25(4)=5\), so their correlation is 0.4.

### 13. What happens two dates apart?

> **Previous**  With shock variance 4, the shared shock gives covariance 2 and correlation 0.4.  
> **Next**  What happens when each shock stays in the series forever?  

Write \(Y_{t-2}=e_{t-2}+0.5e_{t-3}\) beside \(Y_t=e_t+0.5e_{t-1}\).

Compare the sets of shocks with those in the previous calculation.

Would an autoregression with lag-one correlation 0.4 have the same lag-two correlation?

**Solution**

The moving average has independent shock sets at this distance, so correlation is zero. A stationary first-order autoregression with that lag-one correlation gives \(0.4^2=0.16\).

### 14. A unit root does not let shocks fade in the usual way

> **Previous**  At lag two, the moving average loses all correlation, but the lag model retains some.  
> **Next**  Will two economies converge if they face the same future shocks?  

A random walk adds each new shock to the previous level. Assume independent shocks with mean zero and common variance \(\sigma^2\).

Set the autoregressive coefficient to one and the intercept to zero. Each date's level is the previous level plus a new shock. This is a random walk. The coefficient of one is the unit root in this model.

Start at zero and add one to today's shock while holding the other shocks fixed. Today's level rises by one. Tomorrow starts from that higher level, so the difference remains one. Starting from zero, the level at date t is the sum of t shocks. If the shocks are independent with variance sigma squared, the level variance is t times sigma squared. That growing spread violates covariance stationarity.

Compare two responses to one extra unit of shock. After one period, the stable process retains sixty percent of the shock. After four periods, it retains about thirteen percent. After eight, less than two percent remains. The random walk keeps the full increase throughout.

Subtract the previous level from the current one. The first difference equals the new shock in this model. Differencing removes the accumulated level here and changes what we study from a level to a change.

Random walk: \(Y_t=Y_{t-1}+\varepsilon_t\) The coefficient of one on the previous level is the unit root. A shock stays in the level.

If \(Y_0=0\), \(\operatorname{Var}(Y_t)=t\sigma^2\)

\(\Delta Y_t=\varepsilon_t\) Differencing leaves only the new shock.

### 15. Does a gap between two economies disappear?

> **Previous**  A random walk accumulates shocks, so its variance grows over time.  
> **Next**  How does the variance of a random walk compare with that of its changes?  

Now compare two economies with the same growth rule. Let \(g_h\) be their gap after \(h\) periods. Give them identical future shocks.

Start two economies one unit apart and give them exactly the same future shocks.

If half the gap survives each period, the gap falls to one half and then one quarter.

With a unit root, the initial gap survives intact.

Start with \(g_0=1\). The common shocks cancel in the difference.

With persistence 0.5 the next gaps are \(0.5\) and \(0.25\).

With persistence 1 every future gap stays at 1.

### 16. Why does a random walk spread out?

> **Previous**  A unit root preserves the initial gap even when all later shocks match.  
> **Next**  How does a sustained input increase affect a stable outcome over time?  

Start at zero and add independent mean-zero shocks with variance 4. After \(t\) periods the outcome is the sum of \(t\) shocks.

Calculate the variance after 1, 4 and 25 periods.

Find the variance and standard deviation after 1, 4, and 25 periods. What changes if we use the first difference?

Periods | 1 | 4 | 25
--- | --- | --- | ---
Variance | ? | ? | ?
Standard deviation | ? | ? | ?

**Solution**

Periods | 1 | 4 | 25
--- | --- | --- | ---
Variance | 4 | 16 | 100
Standard deviation | 2 | 4 | 10

The variances are 4, 16, and 100. Their square roots give standard deviations of 2, 4, and 10. The first difference is the new shock, with variance 4 at every date.

### 17. A permanent input change can be amplified by outcome persistence

> **Previous**  Each change contains just the new shock, while the level contains all past shocks.  
> **Next**  On the third date, how do one-time and sustained increases compare?  

Use \(Y_t=a+\rho Y_{t-1}+\beta X_t+\varepsilon_t\) with \(\lvert\rho\rvert<1\). Hold the shocks fixed. Keep \(X\) one unit higher on one path from date zero. Here \(\Delta Y_h\) compares the two paths at the same date.

Now add a current input to the autoregression, with input coefficient 0.2 and rho equal to 0.6. In Week Nine we added input slopes. Now each outcome also feeds into the next one. Compare two paths at the same date. Raise the input by one permanently, hold other inputs and innovations fixed, and start both paths at the same previous outcome. The fitted difference is 0.2 immediately. Next it is 0.6 times 0.2 plus 0.2, or 0.32. After that it is 0.392.

As the path settles, the same long-run difference appears on both sides of the recursion. Call it delta Y. Then delta Y equals 0.6 times delta Y plus 0.2. Solving gives 0.5. More generally, the stable long-run multiplier is beta divided by one minus rho. This argument needs stability and a permanent input path. It is different from summing only the directly included input-lag coefficients.

At horizon \(h\), \(\Delta Y_h\) is the gap between the policy path and the baseline path. Both start at the same value.

\(\Delta Y_h=0.6\Delta Y_{h-1}+0.2:\quad 0.20,0.32,0.392,\ldots\)

Long-run gap: \(\Delta Y=0.6\Delta Y+0.2\Rightarrow\Delta Y=0.5\), using \(\beta/(1-\rho)\) in the stable model.

### 18. Why does a permanent input have a larger response?

> **Previous**  New effects of 0.2 combine with earlier effects to give a long-run gap of 0.5.  
> **Next**  How much of last month’s accident pattern carries into this month’s fit?  

Count the date of the first increase as period 1. Each increase adds 0.2. The model carries 60% of the preceding gap into the next period.

With a sustained increase, the gap in period 3 is \(0.2(1+0.6+0.6^2)\).

What is the gap in period 3 if the input rises only in period 1? Compare the two paths.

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

### 19. Inspect persistence in the accident model

> **Previous**  Only the sustained change adds a fresh 0.2 to the gap each period.  
> **Next**  Why does a small error in a lag coefficient near one matter so much?  

Now estimate persistence in the accident data. The coefficient on last month’s log accidents holds the time trend and month of the year fixed.

First read the command. We predict log accidents using last month's value, a time trend and month indicators. The lagged log accident coefficient is about zero point six eight. Its standard error is about zero point zero eight. This standard error allows unequal error variances and dependence over time. That is what the letters H A C refer to. Later we add the laws and economic conditions. Watch how the coefficient changes when we change the comparison.

This estimate does not prove that errors are independent or that every other regressor is exogenous. If omitted persistent errors are related to lagged accidents, coefficient consistency can be threatened. The result should motivate a careful dynamic specification and residual analysis. The next serial-correlation lesson separates those model questions from the covariance adjustment used here.

**Practice:** If last month’s log count was 0.01 higher, how far apart are this month’s fitted logs with the same calendar controls?

**Explanation:** About \(0.68(0.01)=0.0068\) log points. Persistent omitted influences could also contribute to this association.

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

### 20. What does a coefficient very close to one imply?

> **Previous**  With calendar controls, the fitted slope on last month’s log accidents is 0.68.  
> **Next**  How does switching from levels to changes alter the question?  

For a separate example, suppose two stable autoregressions have lag coefficients of 0.95 and 0.99. A permanent unit increase in the input raises both outcomes by 0.2 on impact.

Assume for this exercise that both are stable equations and the input stays higher.

Compute the two implied long-run differences. Why report uncertainty about persistence?

**Solution**

The differences are \(0.2/0.05=4\) and \(0.2/0.01=20\). Small estimation errors near one can produce very large changes in a long-run calculation.

### 21. Differencing changes the target relationship

> **Previous**  Moving from 0.95 to 0.99 multiplies the implied long-run response by five.  
> **Next**  Can differencing independent observations create dependence?  

Are we predicting the number of accidents or its growth since last month? For positive counts, monthly growth is \(100[\exp(\Delta\log Y_t)-1]\) percent, about \(100\Delta\log Y_t\) for small changes.

For the simple random walk, first differencing leaves the innovation. For other processes, differencing may produce a more stable series, but it can also remove useful level information or introduce additional dependence. It is not a universal instruction to difference every variable.

A level relationship and a relationship between changes answer different empirical questions. If studying monthly percentage growth, a difference of natural logs is approximately a growth rate. State why the transformed outcome is appropriate and which long-run question is no longer being estimated directly. Transformation should follow the data process and research target.

For the simple random walk, first differencing leaves the innovation.

A level relationship and a relationship between changes answer different empirical questions.

### 22. What if we difference a series that was already unpredictable?

> **Previous**  A small change in log accidents approximates the proportional change in accidents.  
> **Next**  Why might two unrelated series appear to move together?  

Let \(Y_t=e_t\) be independent mean-zero noise with variance 1. The difference is \(e_t-e_{t-1}\).

Write the previous difference and identify the shock shared with opposite signs.

Compute the lag-one covariance and correlation of the differences.

**Solution**

The covariance is \(-1\). Each difference has variance 2, so correlation is \(-0.5\). Differencing can introduce dependence.

### 23. Unrelated trending series can appear related

> **Previous**  Consecutive changes share a shock with opposite signs.  
> **Next**  What should we check before interpreting a slope between rising series?  

A city’s road length and a distant city’s housing prices both rise. A deterministic trend follows the calendar. A stochastic trend accumulates random shocks. Which could a straight time trend remove?

Two independent series with accumulating random shocks can produce a striking regression fit in levels even without an economic relationship. This is the spurious-regression concern: familiar t statistics and fit measures can look persuasive when the series do not satisfy the usual regression asymptotics.

Inspect time plots and model the source of persistence before interpreting a slope. A common deterministic trend, a trend built from accumulated random changes and stable fluctuations require different treatments. The purpose is not to reject all level regressions, but to establish why the selected equation and inference are justified for the histories being compared.

Two independent series with accumulating random shocks can produce a striking regression fit in levels even without an economic relationship.

Inspect time plots and model the source of persistence before interpreting a slope.

### 24. Trending regression

> **Previous**  Unrelated series can both accumulate shocks and produce a striking fit.  
> **Next**  How can we decide what to do about the trends?  

Would the two series still move together after accounting for their separate trends?

Two unrelated series both rise over time and produce a high \(R^2\) when regressed on each other. What should you do before interpreting the slope?

A high fit can come from unrelated persistent paths. Ask whether the regression errors and reference approximation satisfy the needed conditions.

[Practice Q11.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=11&q=11.2)

**Practice:** Two unrelated series both rise over time and produce a high \(R^2\) when regressed on each other. What should you do before interpreting the slope?

### 25. Trending regression: explanation

> **Previous**  The puzzle is whether the relationship survives after we account for each trend.  
> **Next**  How much new information does a longer series provide?  

A high share of explained variation can reflect two unrelated trends.

Inspect their time plots and consider deterministic trends, stochastic trends and stationarity. A high \(R^2\) does not establish a meaningful relationship. Choose a specification and inference procedure justified by the series' properties. Differencing every series automatically is also not a substitute for reasoning.

Inspect their time plots and consider deterministic trends, stochastic trends and stationarity. A high \(R^2\) does not establish a meaningful relationship. Choose a specification and inference procedure justified by the series' properties. Differencing every series automatically is also not a substitute for reasoning.

### 26. Weak dependence concerns information far apart in time

> **Previous**  How a trend arises helps us choose a model and interpret its fit.  
> **Next**  What does the time average tell us if every month repeats one draw?  

How much information would a hundred copies of one random draw give us?

In the stable AR example, an innovation's contribution is multiplied by 0.6 at each additional date. Far-apart observations therefore share less of the same old innovation. This fading connection motivates weak dependence: sufficiently distant observations are related weakly enough for the averaging and limit arguments being used.

Now draw one random number and record that same number every month. This series is stationary because its distribution stays the same over time. Yet a hundred copies tell us only what the first draw was. This is why we need a separate condition on dependence.

With weak dependence, observations far enough apart share little information in the sense required for the limit result.

The repeated draw has the same distribution every month, but every observation equals the first. Its time average is still that single draw.

[Simulate dependent observations](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=11&mode=class&page=26&v=9f05888e8466). Keep the sample size fixed and raise persistence. Observe how the distribution of the sample mean changes. Then try a longer series at the same persistence.

### 27. Is a constant distribution enough for averaging?

> **Previous**  Distant dates can share the same information even in a stationary series.  
> **Next**  What lets a long series pin down a regression slope?  

Draw one random value \(A\) for the whole economy and repeat it every month. Assume \(E[A]=0\) and positive finite variance.

Every date has the same distribution. The sample mean equals \(A\) for every sample length.

Does the sample mean approach zero as we collect more months?

**Solution**

Generally it does not. This strictly stationary process keeps dependence at all distances. A law of large numbers needs an additional condition that allows averages to stabilize.

### 28. Can a long series reveal the slope?

> **Previous**  Averaging copies of a single draw leaves the original draw unchanged.  
> **Next**  What if the current input and error stay correlated as the sample grows?  

Week 9 showed how a future decision might reveal today’s error. Can the slope still approach its target? For \(T\) months take \(Y_t=\alpha+\beta X_t+u_t\). Bars denote sample averages.

Recall the patrol decision. May can reveal something about April. That can break our proof of unbiasedness. Does it also rule out consistency?

Consider a stationary example with a varying input. Assume the current error averages zero and has zero covariance with the current input. Neither assumption mentions the next patrol decision.

Use the slope error from Week Six. The top is an average of products of centered inputs and errors. The bottom measures the spread of inputs.

The key extra assumption is that these averages settle at their population values despite dependence. The numerator then approaches zero and the denominator approaches a positive number.

Their ratio approaches zero in probability. This gives consistency. We have learned something about long histories without claiming that the estimate is right on average in a short sample. How would we measure uncertainty if neighboring months still share shocks?

Assume a stationary process with finite second moments, \(E(u_t)=E(X_tu_t)=0\), and positive input variance.

Use the Week 6 slope error. \(\widehat\beta-\beta=\dfrac{T^{-1}\sum_t(X_t-\bar X)u_t}{T^{-1}\sum_t(X_t-\bar X)^2}\)

Assume a law of large numbers for these averages. The numerator approaches zero and the denominator approaches \(\operatorname{Var}(X_t)>0\).

Then \(\widehat\beta\xrightarrow{p}\beta\). The arrow means convergence in probability. The estimate can still be biased in short samples.

[Simulate a long series](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=11&mode=class&page=28&v=9f05888e8466). When will more months help you learn the slope?

**Practice:** Once averages settle, how does dependence affect precision? Two monthly contributions have variance 1 each and covariance 0.5. Find the variance of their average, counting both orders of the pair.

**Explanation:** \((1+1+2(0.5))/4=0.75\). Independence would give 0.50.

### 29. Which condition identifies the slope in a long series?

> **Previous**  With stable averages and input variation, zero input-error covariance is key.  
> **Next**  How do links between neighboring months change the variance of a sum?  

Suppose the numerator and denominator averages converge, but \(E[X_tu_t]=0.6\), \(E[u_t]=0\) and \(\operatorname{Var}(X_t)=3\).

Substitute these moments into the slope-error ratio.

Would a longer series or a different standard error repair the gap?

**Solution**

The limiting slope differs from the target by \(0.6/3=0.2\). A longer history can estimate that difference more precisely. The source of correlation must be addressed.

### 30. How many times does a neighboring pair count?

> **Previous**  In this example, the fitted slope stays 0.2 above its target in the limit.  
> **Next**  How do we carry this sum of covariances into uncertainty about a slope?  

Recall the covariance term in a two-slope contrast. Now the two quantities come from different months. A month contributes its centered input times its error. Each of three monthly contributions has variance 1.

In a long series, a slope can settle near its target while neighboring months still move together. How does that affect uncertainty? Start with just three monthly contributions to the slope. Each has variance one. Give adjacent months a covariance of one fifth. January and March have zero covariance. When we square a sum, every pair appears twice. We have two neighboring pairs, so the variance of the sum rises from three to three point eight. How many neighboring pairs would we have in a full year?

Suppose neighboring months have covariance 0.2. January and March have covariance zero. There are two neighboring pairs.

In the variance of the sum, each pair enters twice. For three months we get \(3+2(0.2+0.2)=3.8\).

**Practice:** Keep covariance 0.2 for neighbors and zero otherwise. How many neighboring pairs occur in 12 months? Divide the variance of the sum by 12. What does this ratio approach in a long series?

**Explanation:** We get \([12+2(11)(0.2)]/12\approx1.367\). As the series grows, the number of pairs per month approaches one, so the answer approaches 1.4.

### 31. Which months contribute to uncertainty?

> **Previous**  A series of 12 months contains 11 neighboring pairs. Each pair enters the variance twice.  
> **Next**  How do we count positive and negative covariances at different lags?  

Return to the stationary model with zero input–error covariance. Let \(h\) count months between observations. Assume a joint central limit theorem for the averages and a finite sum of absolute autocovariances.

Subtract the population mean from the input and multiply by the error. Call this month's contribution small s. Let Q be input variance and T the number of months.

The long run variance, capital S, counts the variance of one contribution plus twice the sum of its covariances with earlier contributions. The letter h counts the months between the two contributions. A lag of one compares neighboring months. Why twice? Each pair enters in both orders.

Try a variance of one, a covariance of point two for adjacent months and zero at all longer gaps. What does that give for capital S? Start with one. Add twice zero point two. The long run variance is one point four. Adjacent months carry some of the same news.

Assume the absolute covariances have a finite sum and a time series central limit theorem applies. Multiply the slope error by the square root of T. Its distribution approaches a normal distribution with variance S divided by Q squared. A regression with a trend or policy break needs a separate argument.

Monthly contribution \(s_t=(X_t-E[X_t])u_t\). Write \(Q=\operatorname{Var}(X_t)\).

Long-run variance adds covariance in both time directions. \(S=\operatorname{Var}(s_t)+2\sum_{h=1}^{\infty}\operatorname{Cov}(s_t,s_{t-h})\)

\(\sqrt{T}(\widehat\beta-\beta)\xrightarrow{d}N(0,S/Q^2)\)

Check assumptions separately for a trend or policy break.

[Compare sampling distributions](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=11&mode=class&page=31&v=9f05888e8466). Raise persistence and then increase the number of months.

### 32. Count both directions in the covariance sum

> **Previous**  Long-run variance counts links between months as well as individual variances.  
> **Next**  Can earlier information still improve our prediction of accidents?  

A monthly contribution has variance 2, lag-one covariance 0.3 and lag-two covariance \(-0.1\). More distant covariances vanish.

In a long series each positive lag has a matching negative lag.

Compute the long-run variance. How would using only the variance at one date change the result?

**Solution**

It is \(2+2(0.3-0.1)=2.4\). Using only 2 would miss a net positive contribution from dependence.

### 33. Dynamic completeness is a conditional-mean claim

> **Previous**  Each pair enters twice because we can count the dates in either order.  
> **Next**  What happens if we leave yesterday’s input out of the prediction?  

Suppose we underpredict accidents after busy holidays. Past information is still useful. A dynamically complete conditional mean leaves no predictable average error given the information we chose.

Imagine that you have used the included variables to predict the average accident count for a month. Would earlier travel or enforcement data improve that prediction? A model is dynamically complete relative to a stated set of information when the remaining history in that set adds no mean prediction. The condition depends on which information is available.

Adding the previous outcome might capture omitted history. It also changes the comparison we fit. If earlier shocks remain related to the current error, the lagged outcome may carry some of that relationship into the regressors. Check timing and the mean restriction before choosing the lag.

A residual pattern can tell you where to investigate. Ask what you already knew when you made the forecast. Could any of that information have helped you predict the error?

Dynamic completeness: omitted history adds no conditional-mean prediction for the stated information set.

A lagged outcome changes both the comparison and the needed assumptions.

### 34. Can a missing lag generate predictable residuals?

> **Previous**  In a complete model, the available history cannot improve the mean prediction.  
> **Next**  When can we call a prediction error a new surprise?  

Let \(Y_t=0.5X_t+0.3X_{t-1}+e_t\). Inputs and shocks have mean zero. All draws are independent across dates and between the two series.

Predict using only \(0.5X_t\).

If yesterday’s input was 10, what is the expected error given both inputs?

**Solution**

The remaining error is \(0.3X_{t-1}+e_t\). Given yesterday’s input it has mean 3. A forecast using that information could do better.

### 35. Define the information set before calling an error an innovation

> **Previous**  Yesterday’s input can predict the part of today’s outcome we missed.  
> **Next**  Can past inputs predict an error even when past errors cannot?  

An information set \(I_t\) lists what the forecaster can know at the prediction date. The rule \(m_t\) uses that information. Can anything in the set predict the remaining error?

Let I t denote the information available for predicting the current outcome: the included current inputs and the relevant past observations. A dynamically complete conditional-mean model satisfies E of Y t given I t equals the stated mean m t. Its error is Y t minus m t, so its conditional mean given I t is zero. An error with this mean-unpredictability property is called an innovation relative to that information set.

If past errors are measurable from the past information and the needed moments exist, this restriction implies zero covariance with past errors. The reverse does not generally hold. A failed serial-correlation rejection also does not prove that no useful nonlinear or omitted predictor remains. When new lags are added, verify their timing and reassess the comparison rather than declaring dynamic completeness automatically restored.

For the proposed mean \(m_t\), dynamic completeness requires \(m_t=E[Y_t\mid I_t]\).

\(u_t=Y_t-m_t\Rightarrow E[u_t\mid I_t]=0\).

Mean unpredictability, zero autocovariance and a diagnostic test result are distinct.

### 36. Does zero serial correlation establish a complete mean?

> **Previous**  An innovation has mean zero given the information available for prediction.  
> **Next**  How does adding controls change the lag estimate for accidents?  

Keep the omitted-lag example with independent inputs and independent noise at all dates.

Consecutive forecast errors now use different input draws and different noise draws.

Can the errors be serially uncorrelated while yesterday’s input still predicts today’s error?

**Solution**

Yes. Past errors alone miss information carried by the past input. A residual correlation check cannot certify that every useful predictor has been included.

### 37. Fit a dynamic conditional mean in the same monthly data

> **Previous**  Uncorrelated errors can still hide the influence of an omitted input.  
> **Next**  What does the new lag estimate mean with the extra controls in place?  

Start with the persistence model in lab_10.do. Compare the calendar-only controls with a richer model on the same dates. Reimport traffic.csv and run tsset month_id.

Using traffic.csv, fit the model in the dynamic block of overleaf_technical.do with four-month Newey–West covariance. State the estimation dates, interpret the lagged log-accident coefficient, and explain why its estimated value does not prove stationarity or dynamic completeness. Save your commands, log and output.

[Practice Q11.3](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=11&q=11.3)

**Practice:** Using traffic.csv, fit the model in the dynamic block of overleaf_technical.do with four-month Newey–West covariance. State the estimation dates, interpret the lagged log-accident coefficient, and explain why its estimated value does not prove stationarity or dynamic completeness. Save your commands, log and output. Compare the earlier lag slope on the same dates. Which inputs now stay fixed?

### 38. Fit a dynamic conditional mean in the same monthly data: explanation

> **Previous**  The two models use the same dates so we can compare their lag estimates.  
> **Next**  Which March predictors could a forecaster use at the end of February?  

Both regressions need the previous month’s accident count. Compare the lag slopes using the same 107 months.

Both accident models use the same one hundred and seven months and four month covariance window. The lag coefficient falls from about zero point six eight to zero point three three when we also hold unemployment, laws and weekend counts fixed.

Locally, one percent more accidents last month corresponds to about zero point three three percent more in this month's exponentiated fit. That is a conditional comparison. If persistent shocks are missing, last month's outcome may be correlated with this month's error. Changing the standard error cannot solve that problem. Neither fitted coefficient proves stationarity.

February 1981 through December 1989: 107 months.

Calendar controls only. Lag slope \(0.678336\).

Add laws, unemployment and weekend counts. Lag slope \(0.332658\), four-month Newey–West SE \(0.107125\).

A fitted coefficient in the stable range does not prove stationarity or dynamic completeness.

### 39. Choose a forecast that could really have been made

> **Previous**  Adding laws, unemployment, and weekend counts lowers the lag slope to about 0.33.  
> **Next**  How does holding last month’s accidents fixed change the law comparison?  

Now turn the fitted equation into a forecast. It uses March unemployment to predict March accidents, but the March unemployment figure comes out in April.

At the end of February, list which quantities are actually known.

How would you change the forecasting comparison?

**Solution**

Use the latest published unemployment or a forecast available at the cutoff. A fit using realized March unemployment answers a different question. Check release dates as well as observation dates.

### 40. Add a lagged outcome with its timing made explicit

> **Previous**  A forecast can only use information released by the forecast date.  
> **Next**  How can we compare forecasts from the two accident models fairly?  

Return to the fitted relationship using recorded data. The lag slope falls from 0.678 to 0.333 when we add the laws, unemployment, and weekend counts.

The dynamic accident fit adds last month's log accidents to the controls used earlier. Its lagged-outcome coefficient is 0.333, and its seat-belt-law coefficient is 0.065. The model uses 107 observations because the earliest month lacks a lag.

The law coefficient now describes a comparison at fixed previous accidents as well as the other controls. Its movement need not be a pure correction to the same target. Interpret it with the dynamic equation and consider whether the remaining error can be related to the lagged outcome. The command alone cannot establish that the new specification is dynamically complete.

**Practice:** What does the law coefficient compare that the earlier static model did not hold fixed?

**Explanation:** It compares fitted log accident counts with last month’s log count fixed as well as the calendar, other law and economic controls.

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

### 41. Which prediction errors would you save?

> **Previous**  The law coefficient now compares months with the same past accident level.  
> **Next**  What can the fitted errors tell us about the missing history?  

Compare a static accident equation with one using the previous outcome.

Start both evaluations on the first common date and update each fit only with information then available.

What would go wrong if the first model used extra quiet months?

**Solution**

A lower average error could reflect the easier dates. Compare errors for the same forecast targets, horizon and information dates.

### 42. From dynamic completeness to serial-correlation diagnosis

> **Previous**  Use the same dates, horizons, and information cutoffs to compare forecast errors.  
> **Week 12**  How do we check whether errors from nearby months move together?  

Suppose last month’s accidents help predict this month’s total. Does earlier information still help after fitting the model?

An autoregressive model uses past outcomes, while a distributed-lag model describes the time pattern of an input. Stability and appropriate moment conditions are needed before turning those coefficients into long-run statements.

We next inspect what the fitted errors still remember across dates. Residual correlation can diagnose missing dynamics or a dependent error process, but a test result must be interpreted together with the regressors and the economic model.

Check whether residuals in neighboring months move together. A pattern can point to a missing predictor or to a disturbance that lasts several months.

**Practice:** If an omitted holiday indicator predicts the sign of next month’s error, what should we reconsider first?

**Explanation:** Reconsider the conditional mean and the information available at the forecast date. A different standard error cannot correct the forecast itself.

## Appendix

Further examples, practice and technical derivations for study after class.

### 43. AR long run

> **In class**  Correlation across residuals gives us a reason to revisit the model.  
> **Next**  How large is that steady gap when 60% carries forward?  

Compare the two paths at the same date. In a steady state, how does the gap this period compare with the previous gap?

For \(Y_t=a+0.6Y_{t-1}+0.2X_t+e_t\), what is the long-run response to a permanent unit increase in x under a stable model?

Write the recursion for the difference between two paths. In a stable long run, solve for the same level difference on both sides.

[Practice Q11.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=11&q=11.1)

**Practice:** For \(Y_t=a+0.6Y_{t-1}+0.2X_t+e_t\), what is the long-run response to a permanent unit increase in x under a stable model?

### 44. AR long run: explanation

> **Previous**  At a steady gap, the new effect must replace what fades each period.  
> **Week 12**  How do we check whether errors from nearby months move together?  

Here \(\Delta Y\) means the long-run gap between two paths at the same date. Each period adds a new response while earlier responses fade.

What keeps the difference at its new level? Each period carries forward sixty percent of the previous difference. That leaves forty percent to replace. The permanent input increase adds two tenths each period. At the new steady state, forty percent of the gap must equal two tenths. Divide zero point two by zero point four to get zero point five. This calculation assumes a stable model, an exogenous permanent input increase and no change in the other determinants.

The steady-state change solves \(\Delta Y=0.6\Delta Y+0.2\), so \(\Delta Y=0.2/(1-0.6)=0.5\). This calculation assumes a stable dynamic relation and an exogenous permanent x change with other determinants fixed.

## Worked example · How much of a shock survives?

**Class slide 2**  Keep the one-time shock but change the persistence rate to one half.

A surprise raises a monthly outcome by 8 units. Each month half of the previous deviation carries forward. Hold all subsequent shocks equal across the two paths.

After two months, how far apart are the paths?

Half the shock survives each month. After two months a quarter remains, even though the original shock happened only once.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=11&slide=2&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  What mean can the process sustain from one date to the next?
