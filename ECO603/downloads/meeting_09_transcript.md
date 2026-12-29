# 09. Time series: basic regression and distributed lags

Specify the timing of a regression and recover a response over several dates.

## Full class

### 01. Did a traffic law change accidents, or did the calendar change?

> **Week 8**  Districts in the same region may share a shock. Months next to each other can share one too.  
> **Next**  What does a policy indicator compare in a single monthly series?  

In the school data, sorting the rows did not change which districts we compared. Here every row is a month in one state. Look for gradual change (trend) and recurring patterns (seasonality) around the law date.

Traffic accidents can change after a law for several reasons: policy, travel volume, employment conditions or the time of year. A before-and-after difference combines these influences. Time-series regression uses observations ordered through time to describe a more specific comparison.

We have monthly accident totals for California from January nineteen eighty one through December nineteen eighty nine. Look first for a trend, a gradual movement over time. Then look for seasonality. For example, does the number tend to rise every December? We will account for both patterns before asking whether a change in the law explains the remaining difference.

### 02. A time-only policy variable compares dates

> **Previous**  Travel, employment and seasonal patterns can change when a law starts.  
> **Next**  Can the total number of accidents rise while risk per trip falls?  

Code the law as 0 before it starts and 1 afterward. Every observation in this state belongs to one side of the change.

A dated policy indicator takes the same value for every observation at a particular date. In a single monthly series, its coefficient compares dates before and after the change, conditional on the other included inputs. Other events occurring at the same dates can therefore be mixed into that coefficient.

A calendar specification chooses which common changes are represented, such as a gradual trend or a recurring seasonal pattern. It cannot identify a policy effect merely by naming a date. Later panel comparisons add units as well as dates and require us to check which policy variation survives the chosen controls.

If unemployment also falls at that date, a before-and-after comparison mixes the changes. A separate indicator for every single date would absorb the law indicator too.

Calendar controls and an identification argument have distinct roles.

### 03. A count and a rate answer different questions

> **Previous**  The fitted law coefficient compares dates after adjusting for other inputs.  
> **Next**  What does one observation represent in the California data?  

Exposure means how much driving takes place. Suppose 100 trips produce 2 accidents and 200 trips produce 3. What happened to risk per trip?

Total accidents can rise because there is more driving, even if risk per trip falls. A rate divides a count by an exposure measure, such as vehicle distance or population, depending on the target. Choosing the denominator changes the question and can introduce its own measurement problems.

Our current outcome is the recorded statewide count, logged for the fitted comparison. Do not silently describe it as an accident probability. If the ministry cares about safety per kilometer, identify the exposure data needed and formulate that rate explicitly. A statistically careful regression cannot compensate for an outcome that does not match the policy question.

Total accidents can rise because there is more driving, even if risk per trip falls.

Our current outcome is the recorded statewide count, logged for the fitted comparison.

The count rises, but accidents per 100 trips fall from 2 to 1.5.

### 04. Define the monthly unit and time index

> **Previous**  A statewide accident count alone tells us little about risk per trip.  
> **Next**  How should we find April’s one-month lag when March is missing?  

A lag is an earlier value of the same variable. For April the one-month lag is March, even when a row is missing.

One observation is a statewide month, so 108 records are nine years of monthly totals. A time index identifies the date associated with each observation. In Stata, a numeric monthly date together with a display format records both order and frequency.

The do-file checks the reconstructed date against the original year, sequential time count and eleven calendar-month indicators. A missing month would change the meaning of a row-based previous observation, so a lag should use the declared time index. These checks protect a substantive interpretation: the previous month means the previous calendar month, not merely the row above.

\(t=1,\ldots,108\): monthly observations

January 1981 through December 1989

### 05. Does the previous row mean the previous month?

> **Previous**  Each of the 108 rows refers to one calendar month across California.  
> **Next**  What does a same-month slope between unemployment and inflation tell us?  

A series lists January, February and April. March is absent.

The row before April is February. A one-month lag for April refers to March.

What should Stata return for that lag when the monthly date has been declared correctly?

**Solution**

The lag should be missing. Check for duplicate dates and gaps before building lags. Replacing calendar dates with a row counter would hide the missing month.

### 06. What does a same-month slope compare?

> **Previous**  A calendar lag preserves the gap even when February is the preceding row.  
> **Next**  How can accidents influence future policy without creating a cycle?  

Consider the relation \(\pi_t=a+bU_t+u_t\), with inflation \(\pi_t\) and unemployment \(U_t\) in percent in month \(t\).

With a slope of \(-0.3\), a one percentage point rise in unemployment predicts a drop of 0.3 percentage points in inflation that month.

Does the equation predict the effect next year of a policy that raises unemployment today?

**Solution**

It describes a current association. A policy prediction needs an argument about how unemployment changes, what else changes with it and how later outcomes respond.

### 07. Feedback across dates does not require a causal cycle

> **Previous**  A same-month slope alone cannot tell us next year’s policy response.  
> **Next**  How would we draw a police budget that responds to crime?  

Label the unexpected cause \(u_t\), this month’s accidents \(Y_t\) and next month’s policy \(X_{t+1}\). Could the first change the last?

Before writing a time-series assumption, put the decision on a timeline. Let X be policy and Y accidents. Current policy can affect current accidents. An unexpectedly dangerous month can raise current accidents, and policymakers may respond by changing next month's policy. In the diagram, u is the unexpected current cause and the subscripts identify dates.

Trace the route from the current unexpected cause to current accidents and then to next month's policy. It gives a reason that today's error can be related to a future regressor. No arrow runs backward in time, and there is no directed cycle. We will use this story to distinguish assumptions that condition only on current information from an assumption that conditions on the entire history, including future choices.

\(u_t\rightarrow Y_t\rightarrow X_{t+1}\)

Policy at the next date can respond to an unexpected outcome now.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=09&mode=class&page=7&v=9f05888e8466). Trace the paths and explain why each one is open or blocked.

### 08. Draw police and crime in calendar order

> **Previous**  An unexpected rise in accidents can lead to a policy change next month.  
> **Next**  Can a future policy tell us something about an earlier surprise?  

Apply the same timing logic to policing. More officers may deter crime this year. Unexpected crime may raise next year’s police budget.

Use separate nodes for current police, current crime and future police.

Does linking crime back to policing create a cycle?

**Solution**

The path goes from current police to current crime to future police. The last node is at a different date. A time label prevents us from treating both police budgets as the same choice.

### 09. When does the information arrive?

> **Previous**  This year’s policing and next year’s budget are separate decisions.  
> **Next**  Which information enters the current month’s zero mean assumption?  

Can a future policy tell us something about an earlier surprise?

A surprise rise in accidents this month leads to more police patrols next month. Draw that arrow between dated boxes. Can next month's patrols tell us something about this month's surprise? Yes. This is feedback. Even if today's patrols were decided in advance, conditioning on the full history, including future patrols, may reveal information about today's error.

Patrols are fixed at the start of month \(t\). Unexpected accidents occur later that month.

The city responds with more patrols in month \(t+1\). Later controls can reveal something about the earlier error.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=09&mode=class&page=9&v=9f05888e8466).

**Practice:** Which variable can reveal the current surprise because of the policy response?

**Explanation:** Next month’s patrols respond to the surprise. A decision made before the surprise could still be related to other omitted causes.

### 10. Contemporaneous exogeneity concerns the current regressor vector

> **Previous**  Feedback can undermine assumptions about the whole regressor history even when decisions precede current surprises.  
> **Next**  What could a later patrol plan reveal when we sort the April records?  

Could patrols be high in months with unusually many accidents because the city anticipated danger? Start with the zero conditional mean from Week 3. This time, date the information.

When we compared districts, we asked what the errors averaged at given input values. We can ask that same question about months. The new issue is which dates we include.

Take April. List the inputs in its row, such as patrols and unemployment. We call that list the regressor vector. The error is the part the population equation leaves unexplained.

Contemporaneous means at the same date. Group months with the same current inputs. The assumption is that the errors average zero within each group.

Suppose officials see a warning about dangerous roads and add patrols. The warning also predicts accidents. If we leave it out, months with extra patrols could have unusually high errors. What if officials respond only after the month has ended?

At month \(t\), the regressor vector \(x_t\) is simply the list of inputs for that month. Let \(u_t\) be the part of accidents left unexplained by the model.

Contemporaneous means “at the same date.” Contemporaneous mean exogeneity requires \(E(u_t\mid x_t)=0\).

A warning about dangerous roads could affect both patrols and accidents. If the warning stays in the error, this comparison may fail.

**Practice:** Does the same-month assumption rule out a May patrol response to April accidents?

**Explanation:** No. The assumption conditions on April inputs when discussing the April error. A future patrol decision is outside that list.

### 11. Which months are we allowed to see?

> **Previous**  The current condition uses the inputs in this month’s regression row.  
> **Next**  How does the assumption change if we include future information?  

April patrols were scheduled in March. Suppose the city adds extra patrols in May exactly when April accidents exceed the forecast.

Imagine looking at a completed calendar. The city adds patrols in May exactly when April accidents exceed the forecast. First cover the May column. Among months with the same past and current plans, suppose the positive and negative April surprises balance. Now uncover May. Keep only the records showing extra patrols. In this group, can the April surprises still balance? They are all positive. We learned about April from a later decision, even though nobody in May could have changed what happened in April.

Keep May covered. In April some forecast errors are positive and others negative. Suppose they average zero among months with the same past and current patrol plans.

Reveal that May has extra patrols. By the rule, April accidents must have exceeded the forecast. Our group now contains only positive April errors.

**Practice:** Could a May decision predict an April surprise in the records without causing it?

**Explanation:** Yes. The surprise causes a later response. That response tells us something about the earlier surprise when we sort the completed records.

### 12. Strict and sequential exogeneity condition on different information

> **Previous**  Knowing future decisions can narrow the comparison to months with positive errors.  
> **Next**  What could a future police budget reveal about current crime?  

In the patrol example the May plan reveals April’s surprise. Let \(t\) be the current month and \(T\) the last month in the file. Does our assumption include decisions after \(t\)?

Read the two lists after the conditioning bar. Lowercase x at a date is the list of included regressors then. Capital T is the last date. Strict exogeneity asks the average error at date t to be zero even when we know every regressor value through T, including future choices.

In the feedback example, unusually high accidents today may prompt a policy change next month. Knowing that future policy can then tell us something about today's error. Sequential exogeneity uses the shorter list, ending with today's regressors. It allows that kind of future response.

The shorter restriction still needs a reason. Did the policy decision use information about today's unobserved accident shock? Does the model include the relevant history? State which list you condition on and why a mean of zero is plausible for that list.

Strict: \(E(u_t\mid x_1,\ldots,x_T)=0\) Strict exogeneity also conditions on future inputs.

Sequential: \(E(u_t\mid x_1,\ldots,x_t)=0\) Sequential exogeneity uses only past and current inputs.

### 13. Which conditioning set includes the police response?

> **Previous**  Only strict exogeneity among these conditions includes future inputs.  
> **Next**  How would you compare strict exogeneity with the current-month condition?  

Return to policing. This year’s staffing was fixed last year. Next year’s staffing rises when crime is unexpectedly high this year.

The crime shock can be positive or negative. Suppose it averages zero given past and current staffing.

What would a high future staffing level tell us about the current surprise?

**Solution**

The future decision can reveal information about today’s error. This can violate strict exogeneity even if the current error has mean zero given past and current staffing.

### 14. Strict exogeneity

> **Previous**  A response in next year’s budget can reveal this year’s unexpected crime.  
> **Next**  Why does the zero mean assumption for all dates imply the current one?  

Could this month’s unexpected accident count affect a future policy decision?

Define strict and contemporaneous exogeneity for a time-series regression using \(x_t\) and error \(u_t\). Which is stronger?

Trace the current-error-to-future-policy route. Compare whether future regressors appear in the conditioning information.

**Practice:** Define strict and contemporaneous exogeneity for a time-series regression using \(x_t\) and error \(u_t\). Which is stronger?

### 15. Strict exogeneity: explanation

> **Previous**  The accident example lets us ask which dates belong in each information set.  
> **Next**  Why might an earlier outcome predict today’s regression error?  

Strict exogeneity also restricts the relationship between today’s error and future inputs.

Look at the variables after the conditioning bar. The first equation uses only the regressors dated today. The second adds all other dates, including future dates. If the mean error is zero even with the full history, averaging over the other dates leaves zero given today's regressors alone. The reverse can fail. Tomorrow's policy can reveal information about today's accident shock.

Contemporaneous exogeneity requires \(E(u_t\mid x_t)=0\). Strict exogeneity requires \(E(u_t\mid x_1,\ldots,x_T)=0\) for every t, including future regressors. Strict implies contemporaneous, but the reverse need not hold. These statements use \(x_t\) as the entire regressor vector.

Keep the current inputs fixed and average over all possible earlier and later input histories. If every history gives mean zero, their weighted average is zero too.

### 16. Past outcomes can contain past errors

> **Previous**  Averaging over the other dates preserves a conditional mean of zero.  
> **Next**  How does correlation between adjacent errors affect a lagged outcome?  

A storm disrupts travel for two months. Last month’s accident count carries part of that surprise. Serial correlation means errors at different dates are correlated.

A lagged outcome is the outcome from an earlier date. If it enters the current regression, it includes the influence of earlier unobserved shocks. When those shocks are related to the current error, the lagged outcome can be endogenous in the current equation.

This is a reason to model timing explicitly rather than assume lagging a variable always makes it safe. Some well-specified dynamic models use appropriate sequential restrictions, but an omitted persistent component can threaten coefficient consistency. Serial correlation means that errors at different dates move together. We will develop that dependence and the persistence of past influences in the later time-series lessons, keeping this connection between the regressor and the error in view.

A lagged outcome is the outcome from an earlier date.

This is a reason to model timing explicitly rather than assume lagging a variable always makes it safe.

### 17. Which error does a lagged outcome contain?

> **Previous**  A past outcome carries earlier shocks that may still matter today.  
> **Next**  How does a series of months differ from a sample of independent districts?  

Write \(Y_{t-1}=a+bX_{t-1}+u_{t-1}\). Suppose adjacent errors are correlated and \(X_{t-1}\) is uncorrelated with \(u_t\).

Take the covariance of both sides with \(u_t\).

Is it enough that the lag was observed before the current outcome?

**Solution**

The covariance is \(\operatorname{Cov}(u_{t-1},u_t)\). A lagged outcome can be correlated with the current disturbance even though it is already observable.

### 18. Time ordering changes the meaning of a sample

> **Previous**  The past error can link yesterday’s outcome with today’s disturbance.  
> **Next**  Which assumptions give us unbiased slopes and conventional standard errors?  

We observe one 108-month history. A road closure in March can affect April too. Treating the two months as independent draws would ignore their shared disruption.

A cross section records different units, often at a common date, and a simple sampling argument may treat them as independent draws. A time series instead records one ordered history. Neighboring months can share weather, travel conditions or persistent policy influences. Treating its rows as independent simply because a regression command accepts them would ignore that history.

The averaging and reference-distribution arguments from earlier lessons need conditions appropriate to this dependence. We must ask how strongly dates are related, whether old influences fade and whether the process keeps comparable statistical features over time. Meeting 11 gives those ideas precise names and worked examples. Time-series regression remains useful when the model and uncertainty calculation describe how the history evolves.

An ordered history can share information across dates.

Justify averaging and uncertainty for the process, rather than treating rows as independent.

### 19. Finite-sample OLS assumptions apply to the complete regressor path

> **Previous**  Neighboring months can share information because they belong to one history.  
> **Next**  Why do future observations matter for a slope estimated today?  

Why would a proof about April need any information from May? Recall the slope weights from Week 4. An April observation’s weight depends on inputs from the whole sample.

Consider a simple regression of accidents on patrols with an intercept. How much weight does April receive in the fitted slope?

Subtract the average patrol level from April’s level. That average includes May. The denominator also uses every month. In a multiple regression the same idea applies to the remaining variation after adjustment.

To fix all those weights we condition on the entire input history. Strict exogeneity makes each error average zero even then. That is the step in the unbiasedness argument that can fail when the May decision reveals April’s surprise.

Precision is a separate issue. The conventional variance formula also assumes equal error variances and zero covariance between different dates, given the inputs. Which of those conditions might a road closure lasting three months put in doubt?

Let \(x_t\) list the inputs for month \(t\) and \(T\) be the last month. The full input history is \(\mathcal X=(x_1,\ldots,x_T)\). Require separate variation for each coefficient.

Strict exogeneity gives \(E(u_t\mid\mathcal X)=0\) for every date. With the full history fixed, the weighted errors average zero and OLS is conditionally unbiased.

The conventional variance formula also uses \(\operatorname{Var}(u_t\mid\mathcal X)=\sigma^2\) and \(\operatorname{Cov}(u_t,u_s\mid\mathcal X)=0\) for \(s\ne t\).

**Practice:** Does feedback by itself prove that the estimated slope has a particular direction of bias?

**Explanation:** No. It can invalidate this proof of unbiasedness. The direction and size of any bias depend on the model and how policy responds.

### 20. Where does a finite-sample argument use the future?

> **Previous**  The mean and covariance assumptions play different roles.  
> **Next**  Could unemployment help explain accidents months later?  

Now use one regressor \(X_t\). Define its centered value as \(z_t=X_t-\bar X\) using all dates.

The slope error is \(\sum_t z_t u_t/\sum_t z_t^2\).

Which values of the regressor must be fixed to treat every weight as known?

**Solution**

The mean and denominator use the entire path. A zero error mean given that path delivers conditional unbiasedness when the denominator is positive. Conditioning on this month alone is weaker.

### 21. Does unemployment affect accidents only this month?

> **Previous**  The regression weights use the sample mean and variation across all dates.  
> **Next**  How do a lag, a first difference and a horizon differ?  

A distributed-lag model uses the current and earlier unemployment rates. Bar zero gives the current slope. Later bars correspond to earlier unemployment. The gold line adds the slopes through each delay.

Travel behavior and economic conditions can adjust gradually. A current unemployment change may be associated with current accidents and with accidents in later months. A model containing only the current regressor assumes away those additional direct lag relationships.

A distributed-lag model includes current and earlier values of an explanatory variable. We will use the monthly accident series to distinguish an immediate coefficient from a sum of lag coefficients. Later we allow earlier outcomes to help predict current outcomes, define stability conditions for long-run comparisons and examine misleading relationships between unrelated trending series.

### 22. Define lags, differences and horizons

> **Previous**  A model with several lags lets the fitted response unfold over time.  
> **Next**  How would we build April’s row from four months of unemployment data?  

Unemployment rose from 6% in March to 7% in April. In April, which number describes where we were and which describes how far we moved?

Suppose unemployment was six percent in March and seven percent in April. From April, a lag of one month gives March's value, six percent. The first difference is the April value minus the March value, one percentage point. A lag reads an earlier observation. A difference calculates a change.

A horizon counts how far ahead we look from the starting date. From April, horizon one is May in monthly data. In quarterly data it would be one quarter ahead. Declare the date index in Stata so that the lag and difference operators follow calendar dates, including gaps in the observations.

\(LX_t=X_{t-1}\) The one-month lag is the March level, 6%.

\(\Delta X_t=X_t-X_{t-1}\) The first difference is the April level minus the March level, +1 percentage point. A horizon counts steps forward. From April, horizon 0 is April and horizon 2 is June.

### 23. Build one dated row by hand

> **Previous**  A lag looks back, a difference measures change and a horizon looks ahead.  
> **Next**  What does each slope mean in a model with two unemployment lags?  

Start a new four-month example with unemployment at 5%, 6%, 8% and 7% from January through April.

For April write the current value, first lag, second lag and first difference.

How many rows can enter a model with two lags if these are the only four months?

Month | Jan | Feb | Mar | Apr
--- | --- | --- | --- | ---
Unemployment | 5 | 6 | 8 | 7
First lag | — | 5 | 6 | ?
Second lag | — | — | 5 | ?

**Solution**

Month | Jan | Feb | Mar | Apr
--- | --- | --- | --- | ---
Unemployment | 5 | 6 | 8 | 7
First lag | — | 5 | 6 | 8
Second lag | — | — | 5 | 6

The April row is \((7,8,6)\) and the difference is \(7-8=-1\) percentage point. Only March and April have both lags.

### 24. Write a finite distributed-lag model

> **Previous**  With two lags, only March and April have enough history in this sample.  
> **Next**  How does the example policy rule combine three inflation readings?  

Unemployment rises from 7% to 8% in April alone. Which term carries that April change into the May prediction? Use \(X\) for unemployment in percentage points and \(Y\) for log accidents.

Keep one number in view as the calendar advances. Unemployment is one percentage point higher in April only. How many predictions can that change?

A finite distributed lag model includes the current input and a fixed number of its earlier values. Here we use two earlier months. Notice the change in notation. The letter a is the intercept. The slope subscripts now count months of delay.

In April the change enters the current column, so the fitted difference is beta zero. In May the very same April number is one month old. It contributes beta one. In June it contributes beta two.

By July the equation only looks back as far as May. April has dropped out. We held all other inputs fixed. A persistent omitted cause could still connect unemployment with accident risk. Now trace the same dates with actual numbers.

A finite distributed lag spreads the fitted response over a fixed number of dates. \(Y_t=a+\beta_0X_t+\beta_1X_{t-1}+\beta_2X_{t-2}+\text{controls}+u_t\)

Here \(a\) is the intercept. Subscripts count months of delay. In April the increase contributes \(\beta_0\), in May \(\beta_1\), and in June \(\beta_2\) log points.

In July the April entry drops out. Hold all other inputs fixed. The timing alone cannot establish causality.

**Practice:** If the increase lasted through May as well, which two terms contribute to June’s prediction?

**Explanation:** April is two months old and May is one month old. The fitted June difference is \(\beta_2+\beta_1\) log points.

### 25. Read the terms of a policy-rate equation

> **Previous**  Each slope refers to one month’s unemployment while other inputs stay fixed.  
> **Next**  How does one month of higher input move through a two-lag model?  

Apply the two-lag model to a hypothetical policy rate \(i_t\) and year-over-year inflation \(\pi_t\). Record both as percentages so 2 means 2%.

\(\widehat i_t=0.02+0.07\pi_t-0.01\pi_{t-1}+0.04\pi_{t-2}\)

What rate does the equation predict if inflation is 2 at all three dates?

**Solution**

The fitted policy rate is \(0.02+2(0.07-0.01+0.04)=0.22\), or 0.22%. A change between two fitted rates is measured in percentage points.

### 26. Trace a one-period regressor change

> **Previous**  The policy rule uses current inflation and its two most recent lags.  
> **Next**  How would a change in January inflation alone affect the policy rate?  

For the animation use illustrative slopes \((0.20,0.10,-0.05)\) for months 0, 1 and 2. Raise only the first month’s input by one unit.

Raise the input by one for just one month. Keep the inputs in every other month fixed. Look across the horizons. At horizon zero, the immediate response is two tenths. In the next month, the increase enters as the first lag. The response is one tenth. In the third month, it enters as the second lag. The response is minus five hundredths. From horizon three on, the temporary increase has dropped out of the equation.

Add the three dated responses. Two tenths plus one tenth minus five hundredths gives one quarter. This is the cumulative response to the temporary change. At the last date, the change in the outcome is zero. If a shock also changes later inputs, we must trace those changes too. Here we have held them fixed.

Horizon \(h\): \(0,1,2,3\)

Temporary-input responses: \(0.20,0.10,-0.05,0\)

Cumulative response: \(0.20+0.10-0.05=0.25\)

### 27. Move only the January inflation reading

> **Previous**  A one-month rise can matter even after the input returns to normal.  
> **Next**  What if the input stays higher instead of returning to its old level?  

Return to the policy rate. Raise January inflation by one percentage point and keep inflation fixed in all other months.

The policy rule puts weights \(0.07,-0.01,0.04\) on current inflation and its first two lags. January inflation enters as the current reading in January, the first lag in February and the second lag in March.

Write the four monthly differences through April.

Month | Jan | Feb | Mar | Apr
--- | --- | --- | --- | ---
Inflation change | 1 | 0 | 0 | 0
Rate change | ? | ? | ? | ?

**Solution**

Month | Jan | Feb | Mar | Apr
--- | --- | --- | --- | ---
Inflation change | 1 | 0 | 0 | 0
Rate change | 0.07 | −0.01 | 0.04 | 0

The differences are \(0.07,-0.01,0.04,0\). A single input change moves through each column once. It disappears after the last lag.

### 28. A permanent change has another time path

> **Previous**  January’s inflation enters the rule once in each of three successive months.  
> **Next**  How does the policy rate evolve if inflation stays one point higher?  

Keep the input exactly one unit above its original path from now on. The gap stays at one. Use the same illustrative slopes \((0.20,0.10,-0.05)\).

This time raise the input by one at the starting date and at every date after it. At the start, only the current input is higher, so the fitted change is 0.20. One period later the current input and the first lag are both higher, so add 0.20 and 0.10. Two periods later all three terms are active. Their sum is 0.25 and it stays there.

Here the sum is the difference in the fitted outcome at each sufficiently late date. In the temporary example the same number came from adding responses across dates. The equality follows from the finite distributed-lag model we specified, without a lagged outcome. Explain which input path you are using before interpreting the sum.

Permanent-input responses: \(0.20,0.30,0.25,0.25,\ldots\)

Temporary cumulative response and permanent long-run level contrast are different quantities.

### 29. Keep the increase in every month

> **Previous**  A lasting increase activates all three slopes after two months.  
> **Next**  How might drivers respond to brief and lasting fuel price increases?  

Return to the policy rate and keep inflation one percentage point above its original path from January onward.

The policy rule puts weights \(0.07,-0.01,0.04\) on current inflation and its first two lags. By February both the current and first lagged readings have changed.

Calculate the February and March gaps. What keeps the gap at its March value?

Month | Jan | Feb | Mar | Apr
--- | --- | --- | --- | ---
Inflation change | 1 | 1 | 1 | 1
Rate change | ? | ? | ? | ?

**Solution**

Month | Jan | Feb | Mar | Apr
--- | --- | --- | --- | ---
Inflation change | 1 | 1 | 1 | 1
Rate change | 0.07 | 0.06 | 0.10 | 0.10

The February gap is \(0.07-0.01=0.06\). From March the gap is \(0.06+0.04=0.10\). Each input then stays one point above baseline.

### 30. Why do the two paths diverge?

> **Previous**  The policy rate gap settles once all three inflation readings are higher.  
> **Next**  How would you distinguish the first response from the total after a pulse?  

A pulse is a one-period change. Suppose fuel prices rise in January only. Could February trips still change after prices return to their original path?

Imagine a fuel price increase that lasts just one month.

Drivers may cut trips immediately and change their commuting habits later.

If the higher price stays in place, each new month adds another immediate response to the delayed effects already in progress.

A one-month increase changes January’s price only.

A later change in trips can reflect January’s price.

A permanent increase also changes today’s price. Add the current and earlier contributions.

### 31. Lag sum

> **Previous**  A lasting increase combines new responses with delayed changes in travel.  
> **Next**  Why can one lag sum describe two different paths?  

Use the animation coefficients again. Reconstruct the monthly responses before adding them.

A finite distributed-lag model has coefficients 0.2, 0.1 and −0.05 on current x, lag 1 and lag 2. Compute the impact and the cumulative response to a one-period unit increase in x.

Write the temporary and permanent paths separately. State whether the sum refers to responses across dates or the outcome difference at a late date.

**Practice:** A finite distributed-lag model has coefficients 0.2, 0.1 and −0.05 on current x, lag 1 and lag 2. Compute the impact and the cumulative response to a one-period unit increase in x.

### 32. Lag sum: explanation

> **Previous**  The exercise tracks one unit of extra input for a single period.  
> **Next**  How can we estimate uncertainty if nearby months share shocks?  

The last lag offsets part of the initial increase.

Impact is 0.2. The three-period cumulative response is \(0.2+0.1-0.05=0.25\) outcome units. In this finite-lag model, a permanent unit x increase has a long-run level effect of 0.25 as well. A model also containing earlier outcomes needs a different long-run calculation, developed in Meeting 11.

Impact is 0.2. The three-period cumulative response is \(0.2+0.1-0.05=0.25\) outcome units. In this finite-lag model, a permanent unit x increase has a long-run level effect of 0.25 as well. A model also containing earlier outcomes needs a different long-run calculation, developed in Meeting 11.

### 33. Introduce the uncertainty option before reading the lag table

> **Previous**  A total over time and a lasting level gap can both equal 0.25.  
> **Next**  Which lags explain accidents, and which enter the uncertainty calculation?  

Week 8 allowed different error spreads across independent districts. Months can also move together. Correlation across dates in the same series is autocorrelation. Newey–West changes the uncertainty calculation while keeping the fitted line.

The lag regression is estimated from repeated months, so its errors may move together across time. We use Newey–West inference, a way to estimate coefficient uncertainty while allowing unequal error spread and limited time dependence under appropriate large-sample conditions. The broader name is heteroskedasticity-and-autocorrelation-consistent covariance estimation, abbreviated HAC. Autocorrelation means correlation between a series and its own values at other dates.

The four-lag option here includes error-related covariance information through four months. It does not insert four outcome lags into the mean equation or change the OLS coefficients. We develop the covariance weights and assumptions in Meeting 13. For this table, read the estimated lag coefficients as the dated fitted associations, and keep the uncertainty choice separate from whether unemployment changes identify a causal effect.

HAC means heteroskedasticity and autocorrelation consistent. Newey–West allows unequal error spread and suitable dependence over time.

Four covariance lags cover four months here. The mean equation stays the same.

### 34. Read the observed lag estimates

> **Previous**  Newey–West adjusts uncertainty without adding lags to the fitted equation.  
> **Next**  Why might we struggle to estimate the response for each month separately?  

L(1/2).unem adds two unemployment lags, leaving 106 dates. The option lag(4) uses pairs up to four months apart for uncertainty. The separate law activity uses 108 dates.

Look at the unemployment terms. We use this month and the previous two months to explain accidents. The first two dates lack that history, leaving one hundred and six observations. The estimated current unemployment coefficient is minus zero point zero two two, followed by lag coefficients of minus zero point zero zero three and zero point zero zero three. Each describes a log accident difference per percentage point of unemployment, holding the other inputs fixed.

Now find lag four at the end. That option sets the window for calculating uncertainty. It adds no predictors. Changing this window alone keeps the fitted coefficients and dates fixed.

[Try windows on a separate law model](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=09&mode=class&page=34&v=9f05888e8466). Switch from 106 months with unemployment lags to a static law equation on 108 months. Label the equation first.

```text
. newey logacc unem L(1/2).unem trend i.month, lag(4)

------------------------------------------------------------------------------
             |             Newey–West
      logacc | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
        unem |
         --. |  -.0218345   .0073752    -2.96   0.004    -.0364866   -.0071823
         L1. |  -.0027711   .0075824    -0.37   0.716    -.0178349    .0122927
         L2. |   .0028242   .0079337     0.36   0.723    -.0129375    .0185858
             |
       trend |   .0018359   .0002514     7.30   0.000     .0013365    .0023352
             |
       _cons |   10.67207   .0367848   290.12   0.000     10.59899    10.74515
------------------------------------------------------------------------------
```

### 35. Why can separate monthly estimates be noisy?

> **Previous**  Two unemployment lags enter the fit and four lags enter the covariance.  
> **Next**  How precisely can we estimate the sum of the unemployment slopes?  

Use the inflation example to see why lag slopes may be hard to separate. If inflation equals 2% every month, all three columns coincide.

Change the series slightly so that neighboring months are very similar.

Which comparison has little support in the data?

**Solution**

It is difficult to vary one month while holding adjacent months fixed. The lag sum may be better estimated than individual slopes. Its uncertainty still has to be calculated.

### 36. Estimate uncertainty for the lag sum

> **Previous**  Similar readings in nearby months make their roles hard to separate.  
> **Next**  How does covariance affect the standard error of two slopes added together?  

Use the Week 5 contrast with three weights of 1. The estimated sum is \(-0.02178\) log points per percentage point of unemployment. Its standard error is \(0.00415\). Which covariances matter?

The cumulative coefficient is a linear combination of current and lagged unemployment slopes. Its SE depends on the variances of all three estimates and their covariances. Adding their individual SEs would be incorrect.

Lincom calculates the sum using the fitted covariance matrix. State the outcome scale and whether this is the cumulative response to a temporary change or the eventual level contrast for a permanent change in this particular model. Those two interpretations can share a number while describing different paths. Their meaning comes from the equation and the stated scenario.

**Practice:** If unemployment stays one percentage point higher, what does this sum predict once both lags have adjusted?

**Explanation:** In this model the fitted log accident count is lower by about 0.02178, roughly 2.15% fewer on the exponentiated scale. Other inputs follow the original path.

```text
. lincom unem+L.unem+L2.unem

------------------------------------------------------------------------------
      logacc | Coefficient  Std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
         (1) |  -.0217814    .004154    -5.24   0.000    -.0300341   -.0135287
------------------------------------------------------------------------------
```

### 37. Build the variance of a lag sum

> **Previous**  The sum is about −0.0218 log points per percentage point of unemployment.  
> **Next**  How does testing all slopes at once differ from testing their sum?  

Try a smaller model with just a current slope and one lag slope. Their standard errors are 0.10 and 0.12, and their estimated covariance is \(-0.008\).

For a sustained shift the contrast uses weights \((1,1)\).

Calculate its standard error. What if we ignored covariance?

**Solution**

The variance is \(0.01+0.0144-0.016=0.0084\), giving about 0.092. Ignoring covariance gives about 0.156. Use the covariance estimate suited to the time series.

### 38. Testing no dynamic response differs from testing a zero total response

> **Previous**  Negative covariance makes the sum more precise in this example.  
> **Next**  How can a response disappear in total but matter at individual dates?  

With highest lag \(q=2\), testing the current slope and both lag slopes together imposes three restrictions. Testing their sum imposes one.

In the finite distributed-lag model, let beta zero through beta q be the current and lagged input coefficients. A joint test that all are zero asks whether the input has any modeled response at those horizons. Their sum is called the long-run propensity in this finite-lag model. A test that this sum is zero asks whether a permanent one-unit input change has zero eventual fitted effect in this model.

Positive early and negative later coefficients can sum to zero even though there is a substantial temporary response. A scalar sum needs its covariance-based standard error. The joint restriction needs the covariance of the entire coefficient vector. Use the same sample and the uncertainty procedure justified for the dated observations. Neither test independently establishes that the input change was an exogenous intervention.

No response at any included lag: \(H_0:\beta_0=\cdots=\beta_q=0\).

Zero long-run propensity means no eventual level difference after a sustained unit change. Here \(H_0\colon\sum_{j=0}^q\beta_j=0\).

Different null restrictions answer different empirical questions.

**Practice:** If the estimated responses are 0.2 now, −0.2 next month and 0 thereafter, which null fits that pattern exactly?

**Explanation:** The responses sum to zero. The stronger claim that each response is zero does not describe this pattern. A statistical test would also need the estimates’ uncertainty.

### 39. Can the sum vanish while timing matters?

> **Previous**  The first test checks every date and the second checks the total.  
> **Next**  When do we have enough history to compare models with different lags?  

Suppose a model gives a current response of 0.4 and a one-month delayed response of \(-0.4\).

Compare a test that both coefficients are zero with a test that their sum is zero.

Which restriction is true of this response pattern?

**Solution**

The sum is zero. Both coefficients are nonzero. A permanent change has a first-month impact that disappears, while a temporary change produces two opposite responses.

### 40. The sample changes when lags are added

> **Previous**  An immediate rise of 0.4 and a later fall of 0.4 cancel in the sum.  
> **Next**  How do we separate a change in dates from a change in lag length?  

With two monthly lags, which dates can both models use?

Imagine that the data start in January. To predict February with two monthly lags, we would need January and the previous December. December is missing. March is the first month we can use. If we compare this model with a shorter one, start both in March.

Define the common estimation window before comparing models or applying a fit-loss test. Record the number of usable observations after each transformation. This is the time-series version of keeping samples fixed in multiple regression: a numerical model comparison is informative only when we know which history each equation actually uses.

February needs
\(\text{January and December}\)

March needs
\(\text{February and January}\)

If records start in January, fit both models from March onward. Check for additional missing values before comparing their fit.

### 41. Separate the lag choice from the sample choice

> **Previous**  When records begin in January, March first provides two monthly lags.  
> **Next**  How would you compare two and three unemployment lags on common dates?  

A current-only model uses 108 months. Adding two lags leaves 106 consecutive usable months.

Compare the current-only slope first over 108 and then over 106 months.

Which further comparison isolates adding the lag columns?

**Solution**

Compare the two specifications on the same 106 months. Reporting all three fits separates the date-window change from the change in the fitted relation.

### 42. Trace the actual monthly lag pattern

> **Previous**  Using the same 106 months isolates the change from adding two lags.  
> **Next**  How much does adding a third month change the estimated total?  

Open a fresh log, import traffic.csv and verify 108 rows. Run tsset month_id to tell Stata which column orders the months. Use the distributed lag section of lab_10.do.

Run lab_10.do. Record the current, one-month-lagged and two-month-lagged unemployment coefficients. Calculate their sum and compare it with lincom. Explain the dated response to a one-month, one-percentage-point unemployment increase and the eventual level contrast after a permanent increase. For the extension, use the same trend and month indicators in both fits, keep the same 105 months with an available third lag, and use four-month Newey–West covariance. Compare the two-lag and three-lag sums and their lincom standard errors. Keep your commands, log, output and interpretation.

**Practice:** Record the current and two lagged slopes over 106 months. Check their sum and standard error with lincom. Compare a one-month increase with a lasting increase. Refit with two and three lags over the same 105 months using the same trend, month indicators and four-month covariance window. What changes?

### 43. Trace the actual monthly lag pattern: explanation

> **Previous**  Both fits need the same 105 months when the longer model uses three lags.  
> **Next**  What should we report if an early input also changes later inputs?  

Over 106 months the slope sum is −0.02178. To compare two and three lags, fit both over 105 months. Then use the bus timetable exercise to ask how policy might respond to a surprise.

Our original unemployment model uses one hundred and six months. The three slopes add to about minus zero point zero two one eight. For a temporary one point increase in unemployment, follow each response on its own date. For a permanent increase, the sum gives the eventual difference in fitted log accidents.

Now compare the two models on the same one hundred and five months. Both lag sums are close to minus zero point zero two one seven. The two-lag standard error is about zero point zero zero four three. The three-lag result is very close. Each calculation includes covariance between the estimates.

Because the observations and other inputs are fixed, we can isolate the change from adding a lag. But what if an unexpected event today changes a future input? Draw the transit story from a blank page. Trace the route from a road closure to the next timetable before deciding which exogeneity assumption is at risk.

Using the same 105 months, the two-lag sum is \(-0.021710\) and the three-lag sum is \(-0.021707\).

Four-month HAC SEs: \(0.004251\) and \(0.004219\).

Keep the observations, trend, month indicators and covariance rule fixed.

Two input lags cost two dates. A third costs one more. Distinguish a temporary change from a permanent change.

[Practice Q09.4](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=9&q=09.4)

**Practice:** A transit agency sets its bus timetable before the month begins. The timetable affects the number of late trips that month. A surprise road closure during the month also causes late trips. Late trips lead riders to file complaints, and the agency uses those complaints to set next month’s timetable. Draw and label a DAG with the two timetables, the closure, late trips and complaints. Suppose the closure contributes to the error in a regression of late trips on the current timetable. Trace the path from the closure to the next timetable. Which exogeneity assumption does this path call into question?

**Explanation:** Draw arrows from the current timetable and closure into late trips. Draw late trips to complaints and complaints to next month’s timetable. The closure can therefore predict a future input, putting strict exogeneity at risk.

### 44. Explain a dynamic result with a time path

> **Previous**  On the same 105 dates, the two estimates of the sum nearly coincide.  
> **Next**  How would you trace the route from unexpected accidents to later policy?  

A road closure leads to late trips. Complaints can change the next timetable. If an earlier input changes, do later inputs stay fixed or respond?

A useful dynamic report states the data frequency, timing of the X change, immediate response, relevant later responses and uncertainty for any stated sum or long-run contrast. It says whether the scenario is temporary or permanent and which stability and exogeneity conditions support it.

For the accident application, describe dated unemployment associations rather than a causal experiment unless the design identifies that variation. For a constructed model with a known shock, explain the known assumptions explicitly. This keeps a graph of responses from carrying a stronger interpretation than its source supports.

Trace the arrows from the earliest input to the outcome. There is a direct path and there are paths through later inputs. Holding the later inputs fixed blocks those indirect paths. An unexpected change in the first input is called an innovation. If it changes later inputs too, trace those changes as well. The direct coefficient alone then misses part of the response.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=09&mode=class&page=44&v=9f05888e8466). Try an available control and trace which routes open or close.

### 45. DAG practice: dated policy feedback

> **Previous**  A response depends on which later inputs change and which stay fixed.  
> **Next**  Why could a future policy response undermine strict exogeneity?  

Return to the accident timeline. Draw the route from this month’s surprise to next month’s policy before tracing it on the graph.

Current unexpected accident causes can affect current accidents and hence next month’s policy. Trace that dated route. Why can it challenge strict exogeneity without requiring a future policy to cause an earlier accident?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=09&mode=class&page=45&v=9f05888e8466). Trace the paths and explain why each one is open or blocked.

**Practice:** Current unexpected accident causes can affect current accidents and hence next month’s policy. Trace that dated route. Why can it challenge strict exogeneity without requiring a future policy to cause an earlier accident?

### 46. DAG practice: dated policy feedback: explanation

> **Previous**  The graph places the surprise and the policy response on different dates.  
> **Week 10**  How do units, trends, and seasonal controls change that comparison?  

A future policy variable can carry information about today’s error even when all arrows point forward in time.

The route is \(u_t\rightarrow Y_t\rightarrow X_{t+1}\). It provides a reason that the current disturbance can be related to future regressors, which strict exogeneity conditions on. Every causal arrow still moves forward through the policy process.

A sequential mean assumption uses a different information set and can be considered when current policy is chosen before the current unexpected cause, subject to the full model and timing assumptions. The graph does not prove that assumption. It makes clear why the strict version should not be imposed merely because the observations have dates.

The route is \(u_t\rightarrow Y_t\rightarrow X_{t+1}\). It provides a reason that the current disturbance can be related to future regressors, which strict exogeneity conditions on. Every causal arrow still moves forward through the policy process. A sequential mean assumption uses a different information set and can be considered when current policy is chosen before the current unexpected cause, subject to the full model and timing assumptions. The graph does not prove that assumption. It makes clear why the strict version should not be imposed merely because the observations have dates.

## Appendix

Further examples, practice and technical derivations for study after class.

### 47. DAG practice: partial lag effect or propagated input change?

> **In class**  Next month’s policy may reveal something about this month’s error.  
> **Next**  How does an evolving input change differ from a single lag coefficient?  

An innovation is the unexpected part of an input given earlier information. Could this surprise also change later inputs?

An earlier input influences the outcome directly and by changing later input values. Which routes remain if the later inputs are held fixed? Why can the response to a naturally propagated input innovation differ from the coefficient on that earlier input?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=09&mode=class&page=47&v=9f05888e8466). Try an available control and trace which routes open or close.

**Practice:** An earlier input influences the outcome directly and by changing later input values. Which routes remain if the later inputs are held fixed? Why can the response to a naturally propagated input innovation differ from the coefficient on that earlier input?

### 48. DAG practice: partial lag effect or propagated input change?: explanation

> **Previous**  The graph separates the earliest input from the later inputs it can change.  
> **Week 10**  How do units, trends, and seasonal controls change that comparison?  

Fixing later inputs removes the responses that operate through those inputs.

Holding both later inputs fixed blocks the routes through those input nodes. The direct earlier-input-to-current-outcome route remains. Its partial contrast differs from an intervention that also changes later values of the input process.

For a propagated innovation, trace the resulting entire input path and combine it with the distributed-lag coefficients. For a one-period imposed regressor increase, specify that all other dates remain fixed. A sum of lag coefficients is meaningful for the stated path and model. The word shock alone does not define which path was changed.

Holding both later inputs fixed blocks the routes through those input nodes. The direct earlier-input-to-current-outcome route remains. Its partial contrast differs from an intervention that also changes later values of the input process. For a propagated innovation, trace the resulting entire input path and combine it with the distributed-lag coefficients. For a one-period imposed regressor increase, specify that all other dates remain fixed. A sum of lag coefficients is meaningful for the stated path and model. The word shock alone does not define which path was changed.

## Worked example · How long does spending matter?

**Class slide 26**  Replace the earlier lag coefficients with advertising effects. Follow one dollar over two months.

An extra dollar of advertising predicts 3 dollars of sales this month and 2 dollars next month. There are no later effects.

What is the cumulative response to a one-month increase of one dollar?

Follow one extra dollar of spending through time. Add the response this month to the delayed response next month, counting each change once.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=09&slide=15&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  How would a change in January inflation alone affect the policy rate?
