# 14. Panel methods, DiD and instrumental variables

Choose between a within-unit, before-and-after group, or instrumental comparison.

## Full class

### 01. Can repeated observations improve a policy comparison?

> **Week 13**  Tracking change over time also lets us compare each unit with itself.  
> **Next**  What identifies a single observation in the state panel?  

Follow 48 states for seven years. Does a state’s traffic fatality rate change when its beer tax changes?

States differ in geography, driving culture and other lasting features. If we compare beer taxes and traffic fatalities across states, those differences may enter the estimated relationship. A panel follows the same units over time, so we can also compare a state with itself as its tax changes. The data follow 48 states over seven years.

We will make three comparisons. First, use within-state changes to account for stable differences. Next, use a comparison group's change to estimate the untreated path in a preschool example. Finally, examine whether a tax that shifts cigarette prices can help identify a demand slope. For each design, ask which variation supplies the estimate, which assumptions make the comparison credible, and what determines its uncertainty.

### 02. A panel has identities as well as dates

> **Previous**  Following states over time lets us distinguish changes from lasting differences.  
> **Next**  How can the model distinguish a state baseline from a common year shift?  

Repeated cross sections do not give the same within-unit comparison.

One row is a state in a year. The state identifier connects its observations over time, and the year records when the outcome and tax were measured. A balanced panel has the same set of dates for every unit. An unbalanced panel has some missing unit-date observations.

Before estimating, verify that the state-year pair uniquely identifies rows and inspect the coverage. Repeated records can reflect real panel structure or accidental duplicates. The model must describe the actual units being followed. A survey that samples different households each year may be repeated cross sections rather than a household panel, even though it spans the same dates.

One row is a state in a year.

Before estimating, verify that the state-year pair uniquely identifies rows and inspect the coverage.

### 03. Write a stable omitted effect explicitly

> **Previous**  One row records one state in one year.  
> **Next**  What disappears when we subtract a state’s earlier outcome?  

Pooling treats state-year rows as one sample. A separate state intercept lets each state have its own baseline.

Use i for a state and t for a year. Y is the fatality rate and X the beer tax. Alpha subscript i is an additive state component that is constant across the observed years, such as a stable part of road conditions. Lambda subscript t is a common year shift. The remaining error u subscript i t can vary across both states and years.

The tax coefficient beta is the target slope in this specification. If stable state factors are related to taxes, a regression pooling all observations without accounting for them can mix their contribution into the tax association. Repeated observations let us subtract the same stable component from itself. The next numerical example shows this cancellation before we apply the general first-difference and demeaning formulas.

\(Y_{it}=\beta X_{it}+\alpha_i+\lambda_t+u_{it}\)

\(\alpha_i\) captures stable state differences and \(\lambda_t\) captures a common shift in year \(t\).

\(u_{it}\): remaining state-year error.

### 04. Follow one unit across two dates

> **Previous**  Each state has its own baseline, and each year can shift all states together.  
> **Next**  Which terms remain when we difference the whole equation?  

Subtracting the same unit’s outcomes removes its stable intercept.

Consider a constructed unit with X equal to two before and four after, and Y equal to ten before and fourteen after. Its X change is two and its Y change is four. Suppose its outcome rule contains an unobserved stable component alpha equal to six. Subtracting later Y minus earlier Y subtracts six minus six, which is zero.

This is why a within-unit comparison can remove a stable additive omitted component. It does not remove a component that changes over time or a stable characteristic whose effect itself changes. Common date changes also remain unless the model accounts for them. We now write the subtraction in general notation, keeping i for unit and t for date.

\((X_{i1},X_{i2})=(2,4),\quad(Y_{i1},Y_{i2})=(10,14)\)

\(\Delta X_i=2,\quad\Delta Y_i=4,\quad\alpha_i-\alpha_i=0\)

### 05. First differencing removes a stable unit component

> **Previous**  The same state baseline enters both dates and cancels in the change.  
> **Next**  Can two semesters tell us how an athletic season affects grades?  

A state’s tax and fatality rate both change. Subtract the earlier equation from the later one for that state. What else can still explain its change in fatalities?

With two periods, subtract a state's earlier outcome from its later outcome and do the same for its regressor. The stable alpha i cancels because the same value appears in both equations. The common change in year effects remains as an intercept.

Time-invariant regressors also disappear from a differenced equation. This is useful when the concern is a stable unobserved state characteristic, but it means their separate level coefficients cannot be learned from this within-state change comparison. Time-varying omitted factors remain in the differenced error and can still threaten identification.

\(\Delta Y_i=\beta\Delta X_i+\Delta\lambda+\Delta u_i\) The stable state effect cancels. The common time change \(\Delta\lambda\) and the change in the state’s own shock \(\Delta u_i\) remain.

### 06. A two-period athlete example uses the same algebra

> **Previous**  Tax changes, common year shifts, and changes in the error all remain.  
> **Next**  What happens to independent yearly errors when we take differences?  

Try the same subtraction for athletes’ grades. If every athlete enters the season together, how can we separate the season from a common semester shift?

Instead of following a state over time, follow one student for two semesters. The outcome is the student's grade point average. The sports indicator equals one when the student's sport is in season and zero otherwise. Let each student have a fixed level of preparation. Also allow a common change between semesters.

Subtract the student's first-semester equation from the second. The stable preparation component cancels. A semester change remains, as does any change in unobserved study conditions. Compare students whose season status changes in different ways. Students whose status stays the same can help measure the common semester change. If course difficulty or study time changes with the sports season, that time-varying factor can still confound the comparison. Differencing removes the stable additive component, not every reason that participation and grades might move together.

\(GPA_{it}=\beta\,season_{it}+\alpha_i+\lambda_t+u_{it}\)

\(\Delta GPA_i=\beta\Delta season_i+\Delta\lambda+\Delta u_i\)

GPA means grade point average. The variable \(\mathrm{season}\) takes the value zero or one.

### 07. Differencing can create dependence even from independent level errors

> **Previous**  Students need different changes in season status to separate a semester shift.  
> **Next**  How much correlation does that shared error create?  

Assume independent yearly errors with the same variance \(\sigma^2\). Adjacent differences share one error with opposite signs.

For one state, suppose the error in each year is independent and has variance sigma squared. This year's difference subtracts last year's error from this year's error. Its variance is two sigma squared because the two variances add.

Compare with last year's difference. Last year's level error enters that difference positively and this year's difference negatively. It is the only term they share, so their covariance is minus sigma squared. Dividing by their common variance gives correlation minus one half.

A cluster is a group of observations whose errors may be related. Here the differences from one state form a cluster. The uncertainty calculation can allow dependence within states, under the relevant conditions across states and with enough informative clusters. Whether the differenced regressor is exogenous requires its own assumption.

First difference
\(\Delta u_{it}=u_{it}-u_{i,t-1}\)

Variance
\(\operatorname{Var}(\Delta u_{it})=2\sigma^2\)

Adjacent covariance
\(\operatorname{Cov}(\Delta u_{it},\Delta u_{i,t-1})=-\sigma^2\)

Adjacent correlation
\(\operatorname{Corr}(\Delta u_{it},\Delta u_{i,t-1})=-\dfrac12\)

### 08. Can differencing create dependence?

> **Previous**  Two consecutive changes share one yearly error with opposite signs.  
> **Next**  How can we remove a baseline using a state’s own average?  

Use independent annual errors with common variance \(\sigma^2\). Compare changes that share one year with those two years apart.

The errors in two successive changes are \(u_t-u_{t-1}\) and \(u_{t-1}-u_{t-2}\).

Calculate the correlation between consecutive changes. Which error is shared? Would the result hold for changes two years apart?

**Solution**

The shared error enters with opposite signs. Covariance is \(-\sigma^2\), and both variances are \(2\sigma^2\), giving correlation \(-1/2\). Changes two years apart use disjoint errors and have zero correlation here.

### 09. Demeaning uses each unit’s own average

> **Previous**  Consecutive changes in independent yearly errors of equal variance correlate at −0.5.  
> **Next**  When do demeaning and first differences give the same slope?  

The one-state example gives a slope before adding year effects. Separating a common year shift requires other states with different changes.

Demeaning means subtracting a unit's own time average from each of its observations. For the constructed unit, X values two and four have average three, giving demeaned values minus one and plus one. Y values ten and fourteen have average twelve, giving minus two and plus two. The within-unit slope is therefore two in this simple example.

A stable additive component equals its own time average, so it disappears in this subtraction. With several dates, the transformation uses every available date for that unit rather than just two endpoints. Common year effects must also be accounted for in the transformed equation. Fixed-effects estimation performs this calculation to estimate the slope from within-unit variation. It does not make a changing omitted cause disappear or establish that the remaining regressor changes are exogenous.

\(X_i=(2,4)\Rightarrow X_i-\overline X_i=(-1,1)\)

\(Y_i=(10,14)\Rightarrow Y_i-\overline Y_i=(-2,2)\)

\(Y_{it}-\overline Y_i=\beta(X_{it}-\overline X_i)+(\lambda_t-\overline\lambda)+(u_{it}-\overline u_i)\)

### 10. Two-period fixed effects and first differences share a slope identity

> **Previous**  Subtracting the state average leaves each observation’s deviation from it.  
> **Next**  How do the price and sales products show why the slopes agree?  

The identity requires the same two-period sample and specification.

With two observations per unit, demeaning produces one half of the change and its negative. OLS on these within deviations therefore gives the same slope as the first-difference regression with compatible time terms. This is a calculation identity, not a statement that every panel specification must agree.

Our application uses two dates for the difference, nineteen eighty two and nineteen eighty eight. The fixed effects regression uses all seven years. It also uses movements between those endpoints. The slopes can differ because we changed the observations that supply the variation. The equivalence we just proved applies when both methods use the same two dates and compatible time controls.

With two observations per unit, demeaning produces one half of the change and its negative.

Our application compares a two-period change from 1982 to 1988 with a fixed-effects fit using all seven years.

### 11. Why do two dates give the same slope?

> **Previous**  The slopes agree with two dates per unit and matching samples and specifications.  
> **Next**  Does comparing each state with itself change the sign of the tax slope?  

Check the two-date identity with a simple price and sales example before returning to beer taxes. For one state, price rises from 10 to 16 and sales fall from 90 to 78.

First differences are 6 and \(-12\). Deviations from state means are \((-3,3)\) and \((6,-6)\).

Compare the slope numerator and denominator from the two deviations with the first-difference products.

**Solution**

The within products sum to \(-36\) and input squares sum to 18. First differences give \(-72\) and 36. Both are scaled by one half for every state, so the common slope is unchanged with matching specifications.

### 12. Read pooled and within-state associations

> **Previous**  Demeaning halves both the numerator and denominator in the two-date calculation.  
> **Next**  Which changes can a common year effect explain?  

Return to beer taxes and fatalities. With year effects alone the slope is 0.366. Two-way fixed effects also let each state have its own baseline. Compare the slope below.

Pooling here allows a common shift each year. Two way fixed effects also give each state its own baseline. Now compare the slopes. The pooled tax coefficient with year indicators is 0.366. The two-way fixed-effect coefficient is -0.640. Their signs differ. This is evidence that between-state and within-state comparisons in these data are not interchangeable.

The fixed-effect coefficient is measured in fatalities per ten thousand residents per unit of the recorded real tax measure, conditional on the time effects. It is not automatically causal: changing state conditions may influence both policy and fatalities. Interpret the coefficient movement through the comparison each estimator uses, rather than choosing the sign that best fits a preferred story.

```text
. xtreg fatality beertax i.year, fe vce(cluster state)

------------------------------------------------------------------------------
             |               Robust
    fatality | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
     beertax |  -.6399799   .3570783    -1.79   0.080    -1.358329     .078369
             |
       _cons |    2.42847   .2016884    12.04   0.000     2.022725    2.834215
-------------+----------------------------------------------------------------
```

### 13. Use year effects for common shocks

> **Previous**  The beer tax slope turns negative when we add state effects to year effects.  
> **Next**  Can we estimate a tax slope if all districts face the same tax each year?  

They do not remove state-specific changes.

A year effect permits a common intercept change for every state in the same year. It can absorb a nationwide shift represented by that common component. State effects instead absorb stable additive differences between states. Including both asks which tax changes remain beyond each state's stable level and the common year shifts.

The separate housing diagram illustrates the limit of common time controls. Nearness to an incinerator, a facility that burns waste, can be associated with stable location quality, which also affects house prices. Conditioning on common time conditions does not close that location route. Removing a stable additive location component uses a different comparison, and its causal interpretation still requires assumptions about changing local factors. An algebraic subtraction does not literally erase a causal arrow from the world.

Year effects: common date shifts. State effects: stable additive state differences.

A location common cause is not removed by a common calendar control.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=13&v=8323aaf610ab). Try an available control and trace which routes open or close.

### 14. What year effects absorb

> **Previous**  Common year effects can absorb nationwide shifts but leave local changes.  
> **Next**  Can a tax that varies only by year still affect two groups differently?  

Consider a tax that is the same for every district in a given year. Let \(near_i\) equal one for a nearby district and zero for a more distant one.

\(Tax_t\) is identical across all districts in each year. Can its coefficient be estimated separately in a regression with an intercept and a full set of year effects? Can \(Tax_t\times near_i\) survive?

Try reproducing the common tax column using the year indicators. Then ask whether the tax-by-group product has additional variation.

[Practice Q14.4](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.4)

**Practice:** \(Tax_t\) is identical across all districts in each year. Can its coefficient be estimated separately in a regression with an intercept and a full set of year effects? Can \(Tax_t\times near_i\) survive?

### 15. What year effects absorb: explanation

> **Previous**  The question is which tax variation remains after accounting for the year.  
> **Next**  How do year indicators reproduce a tax that rises from one to two?  

Year indicators already account for a tax that changes only across years.

The common tax column is a linear combination of the year indicators, so its separate coefficient is not identified in that regression. The tax-by-group product can retain variation because it differs across groups within years. Check that it is not reproduced by all the included controls. It describes a differential group slope. It does not recover the absorbed common tax effect.

The common tax column is a linear combination of the year indicators, so its separate coefficient is not identified in that regression. The tax-by-group product can retain variation because it differs across groups within years. Check that it is not reproduced by all the included controls. It describes a differential group slope. It does not recover the absorbed common tax effect.

### 16. Check whether fixed effects absorb a regressor

> **Previous**  A tax interaction may still vary across groups within the same year.  
> **Next**  What must we assume about state errors and the full tax history?  

Try a tax of one in the first year and two in the second year in every district. Let the near indicator distinguish two location groups.

A year indicator permits a separate intercept shift for each year. Suppose a tax is one in the first year and two in the second for every district. With an intercept and an indicator for the second year, the tax equals the intercept column plus that indicator. It supplies no separate variation, so its coefficient cannot also be estimated. We say the year effects absorb it.

Now multiply the tax by near, a zero-or-one indicator for a location group. In each year the product differs between the groups, and its group difference changes across years. It can therefore have variation beyond the common year shifts. The coefficient is a differential group slope, while the common tax slope remains absorbed. With separate unit and year intercepts, check the variation that survives both kinds of controls.

If \(Tax_t=1+1\{t=2\}\), its column duplicates year-intercept variation.

\(Tax_t\times near_i\) can vary across groups within a year.

A separate coefficient needs variation beyond the included controls.

### 17. State the fixed-effects exogeneity condition

> **Previous**  The intercept plus a second-year indicator reproduces the entire tax series.  
> **Next**  Why might errors remain related within a state after fixed effects?  

Transforming variables does not make their remaining changes random.

A common sufficient mean assumption is that the error at each date averages to zero given the unit's full regressor history and its stable effect. This is a strict-exogeneity condition for the panel model. It rules out, for example, an unobserved current fatality shock that drives future tax changes in a way incompatible with the restriction.

First-difference OLS instead needs its differenced regressor to have the required lack of relation with the differenced error. These assumptions should be discussed in the application's timing and policy context. A transformation removes the stable component algebraically. The remaining exogeneity is a substantive claim.

\(E(u_{it}\mid X_{i1},\ldots,X_{iT},\alpha_i)=0\) as a sufficient panel condition

### 18. Cluster inference for repeated units

> **Previous**  Changing local risks can still affect both tax decisions and fatalities.  
> **Next**  How large is the fitted change for a tenth of a tax unit?  

A cluster groups observations whose errors may move together. For a state policy, years within a state can share shocks even after we remove a stable state baseline.

A cluster is a group whose observations may share errors. When we follow a state over time, unexpected changes in one year may be related to changes in other years. Removing a stable state component from the mean leaves this possibility open. State-clustered standard errors allow dependence within a state, under suitable independence across states and with enough informative states for the approximation.

Choose clusters by asking which observations share a policy decision or an economic shock. A sample with many districts inside a few states may contain only a few independent state-policy changes. Report the cluster structure alongside the number of observations and consider the limits of ordinary cluster inference when there are few clusters.

State fixed effects remove stable mean differences. Errors within a state may still be related across years.

The policy assignment and shared shocks help determine the appropriate clustering unit.

### 19. Interpret a feasible tax difference

> **Previous**  State effects remove stable baselines, but a shock can last for several years.  
> **Next**  What makes two districts share a source of uncertainty?  

The fitted change is \(0.10(-0.63998)=-0.063998\) fatalities per 10,000 residents. The 95% interval includes zero.

What would a tax increase of ten cents mean in the fitted model? Multiply the slope by one tenth because the tax is recorded in dollars. This gives a decrease of about zero point zero six four fatalities per ten thousand residents. Read the confidence interval in those same units. The estimate compares changes within states after accounting for common year effects.

Explain the within-state adjustment and time effects in the same result sentence or nearby paragraph. Then state the remaining time-varying confounding concern. A panel result can be useful while still requiring this design qualification. The value of the method is that it removes a named stable source of omitted variation.

```text
. lincom .10*beertax

------------------------------------------------------------------------------
    fatality | Coefficient  Std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
         (1) |   -.063998   .0357078    -1.79   0.080    -.1358329    .0078369
------------------------------------------------------------------------------
```

### 20. Choose the dependence unit for inference

> **Previous**  The fitted decline is 0.064 fatalities per 10,000, and the interval includes zero.  
> **Next**  Would grouping observations only by district capture a statewide shock?  

The number of rows need not equal the number of independent sources.

Imagine a state policy observed for many districts. Districts in one state may share an implementation decision or an economic shock, so their errors need not be independent. Adding districts within that state then adds less independent policy information than adding another independently assigned state.

A cluster is a group within which errors may be related. Cluster-robust inference allows that within-group dependence while relying on suitable independence across clusters and enough informative clusters. The clustering unit should follow the policy assignment and error story. It is not selected to obtain a preferred standard error. For repeated state observations, state clustering is often a candidate, but common national shocks or very few states require additional care. Our repeated-state data provide this within-state dependence example.

Cluster: a group within which errors may be related.

Independent information follows the assignment/error structure, not just the row count.

### 21. Cluster choice

> **Previous**  A state decision can affect several districts at once.  
> **Next**  When is the state a reasonable unit for clustering?  

Which observations share the same policy decision?

A policy is assigned to states and repeated outcomes are observed for many districts over years. Why is clustering by district alone potentially insufficient?

Rows from districts in one state can share the same policy and shocks. Identify the independent assignment units before choosing the covariance calculation.

[Practice Q14.7](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.7)

**Practice:** A policy is assigned to states and repeated outcomes are observed for many districts over years. Why is clustering by district alone potentially insufficient?

### 22. Cluster choice: explanation

> **Previous**  Several districts can share a decision made by one state.  
> **Next**  How does comparing only 1982 and 1988 change the estimated slope?  

Use the policy assignment level to assess which errors might move together.

Errors and policy exposure may be shared across districts within a state. Start by clustering at the state level if states are the independent units and districts within each state share the policy. Few states require special care, and a universal cluster-count threshold is not a theorem.

Errors and policy exposure may be shared across districts within a state. Inference should reflect the assignment and dependence structure. State clustering is a starting point when states are independent sampling/assignment clusters. Few states require special care, and a universal cluster-count threshold is not a theorem.

### 23. Inspect the 1982-to-1988 changes separately

> **Previous**  State clustering allows dependence within states and needs independent clusters.  
> **Next**  What happens if we start the comparison in 1983 instead?  

Return to the 48 states. For each state, dy is the change in traffic fatalities per 10,000 residents and dx is the change in beer tax from 1982 to 1988.

The regression of state fatality changes on tax changes compares nineteen eighty two with nineteen eighty eight. Each state contributes one change. Across forty eight states the slope is about minus one point zero four. The fixed effects model uses all seven observations for each state.

Discuss why their estimates need not be equal and which changes each model can remove. A stable state component cancels in both. State-specific changes across the selected interval can remain in the differenced error. A longer interval does not automatically make those changes unrelated to policy, and the covariance calculation should reflect the actual resulting sample.

```text
. regress dy dx, vce(robust)

------------------------------------------------------------------------------
             |               Robust
          dy | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
          dx |  -1.040973   .3550061    -2.93   0.005    -1.755563   -.3263823
       _cons |  -.0720371   .0653552    -1.10   0.276    -.2035903    .0595161
------------------------------------------------------------------------------
```

### 24. Distinguish within-state and endpoint comparisons

> **Previous**  Each state now supplies one change between the two endpoints.  
> **Next**  Why can the endpoint and seven-year estimates differ?  

Which years contribute to the estimate in each regression?

Run lab_13.do using panel.csv. Compare the pooled and fixed-effects beer-tax slopes. Translate a ten-cent tax difference under the fixed-effects fit. Then compare the endpoint first-difference result and explain why it need not equal the seven-year fixed-effects estimate.

Now change the starting year to nineteen eighty three and keep the endpoint at nineteen eighty eight. Use the same forty eight states. Compute the changes yourself. How much does the slope move when you change the starting year? Save your commands, log and explanation.

[Practice Q14.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.1)

**Practice:** Change the endpoint first-difference comparison to 1983 and 1988. Use the same 48 states, calculate the differences yourself and compare the slope with the original endpoint window. Keep your commands, log, output and interpretation.

### 25. Distinguish within-state and endpoint comparisons: explanation

> **Previous**  Keeping the same 48 states lets us isolate the change in starting year.  
> **Next**  Can a comparison of home prices near and far account for location quality?  

An endpoint change and a comparison using every year need not carry the same information.

With year controls, the pooled slope is about zero point three seven. Adding state fixed effects gives about minus zero point six four. So a tax increase of ten cents corresponds to about zero point zero six four fewer fatalities per ten thousand residents in the second model. We cluster by state because each state contributes repeated observations.

For nineteen eighty two through nineteen eighty eight, the slope using just the endpoints is about minus one point zero four. The fixed effects fit also uses the changes between those dates. We would expect equal slopes only in the matching two period comparison. Both methods remove stable additive state differences. Neither removes every changing cause of fatalities.

When we begin instead in nineteen eighty three, the slope is about minus zero point eight five. Its robust standard error is about one third. All forty eight states remain. Changing the starting year changes the comparison. The difference in estimates alone cannot tell us which window identifies a causal effect.

The state fixed effects slope is \(-0.639980\). The 1982–1988 endpoint slope is \(-1.040973\).

1983–1988 endpoint slope: \(-0.845389\), robust SE \(0.332000\).

A changed endpoint window changes the dated comparison.

### 26. DAG practice: pooling is not within-location identification

> **Previous**  Changing the dates changes which tax and fatality movements enter the slope.  
> **Next**  Can we compare price changes if a home never changes location?  

Return to home prices near an incinerator. A difference in differences (DiD) compares the price change near the facility with the change farther away.

In the incinerator example, common time conditions affect prices while stable location quality affects proximity and prices. Do year indicators close the location route? If proximity never changes, what happens to its level coefficient under unit fixed effects, and what extra comparison could support a DiD question?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=26&v=8323aaf610ab). Try an available control and trace which routes open or close.

[Practice Q14.11](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.11)

**Practice:** In the incinerator example, common time conditions affect prices while stable location quality affects proximity and prices. Do year indicators close the location route? If proximity never changes, what happens to its level coefficient under unit fixed effects, and what extra comparison could support a DiD question?

### 27. DAG practice: pooling is not within-location identification: explanation

> **Previous**  A home’s proximity can stay fixed even as its price changes.  
> **Next**  How could expanding preschool access change mothers’ employment?  

Parallel untreated trends means that, without the opening, average prices near and far would have changed by the same amount.

Year indicators do not block \(X\leftarrow C\rightarrow Y\) through stable location quality. Unit fixed effects can cancel an additive stable location component, but they also absorb a proximity indicator that never changes within a unit. Its separate level coefficient is then unavailable.

A proximity-by-post-period interaction can vary across groups and dates. Interpreting that interaction as a DiD effect requires a well-defined intervention and parallel untreated trends, along with the other stated comparison assumptions. Neither pooling nor the causal diagram alone establishes those assumptions.

Year indicators do not block \(X\leftarrow C\rightarrow Y\) through stable location quality. Unit fixed effects can cancel an additive stable location component, but they also absorb a proximity indicator that never changes within a unit. Its separate level coefficient is then unavailable. A proximity-by-post-period interaction can vary across groups and dates. Interpreting that interaction as a DiD effect requires a well-defined intervention and parallel untreated trends, along with the other stated comparison assumptions. Neither pooling nor the causal diagram alone establishes those assumptions.

### 28. Build a difference-in-differences comparison

> **Previous**  Near and far homes may experience different price changes after the opening.  
> **Next**  How could preschool access change the way a mother uses her time?  

Can access to Head Start preschool help mothers take paid work? Compare employment changes in two groups of families.

Can expanded preschool access allow mothers to take paid work? This is the Head Start policy question in the instructor's reference material. We now build the difference-in-differences method, abbreviated DiD, for that question. Preschool may relax child-care constraints, but mothers can use the released time for work, care or other activities. Economic reasoning motivates a response to measure. It does not determine its size in advance.

For a two-period teaching design, define a group eligible before the expansion and a comparison group not eligible. Observe maternal employment before and after the specified expansion. A difference-in-differences comparison subtracts the comparison group's change from the eligible group's change. The related reading studies Head Start expansions and experimental access, but our simple two-group diagram is a teaching model, not a replication of that paper's full research design.

Policy question: preschool access and maternal employment.

Define eligibility before the expansion, the comparison population and the two dates.

Reading: Wikle and Wilson (2023), Access to Head Start and Maternal Labor Supply.

### 29. Preschool access changes a household’s feasible choices

> **Previous**  We can compare employment changes for eligible mothers and a comparison group.  
> **Next**  Is the effect of offering a place the same as the effect of attending?  

Released care time can support paid work or another activity.

The diagram adapts the time-allocation illustration in the original Head Start slides. The horizontal axis records home and other non-market time, and the vertical axis paid-work time. In the schematic example, three hours are initially available after required child care. Point E one allocates one hour to other activities and two to paid work.

Suppose preschool releases three more hours. One possible choice, E two, keeps other time at one hour and increases paid work to five. Another, E three, keeps paid work at two and increases other time to four. These points illustrate feasible choices, not estimated household responses. Wages, job availability, preferences and the hours covered by preschool affect which choice is made. We therefore need outcome data and a defensible policy comparison.

Axes: home/other time and paid-work time.

Preschool can relax a care constraint without forcing a particular response.

The diagram is a constructed time-allocation illustration.

### 30. Which effect would a preschool expansion measure?

> **Previous**  Preschool can free time for paid work or other activities.  
> **Next**  Which families qualify, have access, and actually attend?  

Suppose 100 eligible mothers receive an offer and 60 enroll a child. The other 40 use different care arrangements or stay home.

List one way an offer could change employment without changing enrollment.

Why is dividing an employment change by 0.6 not automatically valid?

**Solution**

An offer may alter search or planned work even before take-up. Converting an offer effect into an attendance effect needs an argument about who changes participation and whether the offer has other effects.

### 31. Eligibility, access and participation are different variables

> **Previous**  An offer can change a job search even before a child enrolls.  
> **Next**  How could we estimate what participants would have earned without the program?  

State the policy exposure whose effect is being studied.

Eligibility is meeting the policy's rules. Access means that a preschool place is available. Participation means actually using a place. These can differ: eligible families may face shortages or choose another arrangement. Our classroom expansion comparison concerns the eligible group's exposure to expanded access, not automatically the effect of attending preschool for a participant.

The assumed DAG links access to care constraints and maternal employment. Prior household factors can influence both access and employment. Holding a post-expansion care measure fixed can remove a mechanism that belongs to the total access effect. The graph helps articulate timing and possible channels, while DiD still needs an argument about untreated changes over time. Neither eligibility nor a regression control supplies that argument by itself.

Eligibility means meeting the policy rules. Access means a place is available. Participation means using that place.

Define the expansion comparison before interpreting a coefficient as an attendance effect.

Parallel untreated trends means both groups would have had the same average change without expansion.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=31&v=8323aaf610ab). Try an available control and trace which routes open or close.

### 32. Build the missing path before subtracting

> **Previous**  Eligibility, access, and attendance describe different stages of the policy.  
> **Next**  Why can the implied effect on employment change when all four rates stay fixed?  

Practice the missing-outcome calculation with earnings before applying it to employment. In thousands of dollars, participants start at 30 and the comparison group at 50.

Before the program, the participating group already earned less.

That gap alone does not tell us how their earnings would have changed without the program.

To build the missing comparison, add the other group's change to the participants' own starting level.

The initial gap is \(30-50=-20\).

The comparison group moves from 50 to 55.

With parallel untreated changes, participants would reach \(30+(55-50)=35\).

### 33. Parallel trends is about unobserved untreated changes

> **Previous**  With parallel trends, both groups would see the same average change without help.  
> **Next**  What if eligible mothers would have gained two extra points anyway?  

For maternal employment, add the comparison group’s change to the eligible group’s starting rate. Vary the assumed trend and watch what changes while the observed rates stay fixed.

Read the four rates in this constructed example. A is the eligible group's rate before expansion, 40 percent, and B its later observed rate, 48 percent. C and D are the comparison group's rates, 60 and 63 percent. The eligible group's observed increase is eight percentage points. The comparison group's increase is three.

The missing quantity is the eligible group's later rate without expansion. Parallel untreated trends says that without expansion the two groups would have had the same average change. It allows them to start at different levels. Use the comparison group's three-point increase for the eligible group. The assumed eligible post rate without expansion is 43 percent. It appears on the dashed line.

Compare the observed 48 with that assumed 43. The five-point difference estimates the average effect for the eligible group under the design assumptions. Here the treatment is exposure to expanded preschool access, which can affect eligible mothers even if some do not use a preschool place.

Try a different assumption. Suppose employment would have reached forty-six percent without expansion. The observed rate is still forty-eight percent, so the implied effect is now two percentage points. The observed difference in changes is still five.

The slider changes the assumed missing path. The observed difference stays at five points. What changes is the effect we infer from the assumed path without expansion.

Observed DiD in percentage points
\(\underbrace{(48-40)}_{B-A}-\underbrace{(63-60)}_{D-C}=5\)

Parallel trends means the groups would have seen the same average change without expansion. Their starting levels may differ.

Assumed rate without expansion
\(40\%+(63\%-60\%)=43\%\)

Move the slider to change the assumed untreated path. The four observed rates and their difference in differences stay fixed.

### 34. How much does the missing trend matter?

> **Previous**  We observe both groups’ changes but must infer the untreated employment rate.  
> **Next**  What else could undermine the comparison before or after expansion?  

Return to maternal employment. Eligible mothers move from 40 to 48 percent. The comparison group gains three percentage points.

Suppose that without the expansion the eligible group would have gained two points more than the comparison group.

Recalculate the missing employment rate and the effect. Which observed numbers changed?

**Solution**

The untreated rate becomes \(40+3+2=45\) percent. The effect becomes three points. The observed difference in differences remains five points. The identifying assumption changed.

### 35. No anticipation and stable comparison units also matter

> **Previous**  A faster assumed untreated trend reduces the effect attributed to expansion.  
> **Next**  How do we express the employment comparison on a zero-or-one scale?  

Define when treatment can begin to affect behavior.

No anticipation means that the expansion has not already changed the measured pre-period outcome. A mother who starts searching for work before places open can create an anticipation issue. Choose the policy timing and baseline with that possibility in mind.

We also need a well-defined exposure and a suitable comparison population. If expanded preschool changes private care prices for ineligible families, their outcomes may be affected too. If the mix of mothers in the sample changes, the group means can change for a compositional reason. These are substantive questions about the policy and observations. They require institutional evidence and careful definitions alongside the parallel-trends argument.

No anticipation: the policy has not already changed the baseline outcome.

Check spillovers and the population represented at both dates.

A clear policy definition is part of the causal model.

[Practice Q14.6](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.6)

**Practice:** Employment moves from 40% to 48% among eligible mothers and 60% to 63% in the comparison group. Draw the four cells. Predict the untreated eligible rate and explain your assumption.

### 36. DiD arithmetic

> **Previous**  An early response or a spillover could change one of the comparison rates.  
> **Next**  How large is the employment gap under parallel untreated trends?  

Compute each group’s change first. What change would eligible mothers have experienced without expansion?

In the Head Start teaching diagram, eligible mothers’ employment rises from 40% to 48%. Comparison mothers’ employment rises from 60% to 63%. Calculate DiD in percentage points and on the zero-or-one employment-regression scale. State the untreated-trend assumption.

First calculate each group’s change in the same units, then subtract. Explain which post-period mean is missing.

Work in percentage points before converting to a zero-or-one outcome scale.

**Practice:** In the Head Start teaching diagram, eligible mothers’ employment rises from 40% to 48%. Comparison mothers’ employment rises from 60% to 63%. Calculate DiD in percentage points and on the zero-or-one employment-regression scale. State the untreated-trend assumption.

### 37. DiD arithmetic: explanation

> **Previous**  The same four rates can be expressed as percentages or probabilities.  
> **Next**  Which term in the regression captures that extra change?  

The comparison group supplies the assumed untreated change. Five percentage points correspond to \(0.05\) on the zero-or-one scale.

The eligible change is eight percentage points and the comparison change three. The difference is five percentage points, or 0.05 on a zero-or-one outcome scale. Under parallel untreated trends the eligible group’s no-expansion post rate would be 43%. A causal interpretation also requires an unaffected baseline, no spillovers into the comparison group, a well-defined policy, and comparable sampling. The numbers are constructed, not estimates from the Head Start paper.

Eligible mothers
\(48-40=8\)

Comparison group
\(63-60=3\)

Implied rate without expansion
\(40\%+3\%=43\%\)

Estimated effect
\(48\%-43\%=5\text{ percentage points}\)

The last two steps require parallel untreated trends and a valid comparison group.

### 38. The interaction in a two-by-two DiD equation has a specific meaning

> **Previous**  The estimated gap is five percentage points, or 0.05 on the probability scale.  
> **Next**  Can we recover all four employment rates from that one equation?  

Employment \(Y\), eligibility \(G\), later period \(P\). The model \(Y=a+bP+cG+dGP+u\) fits all four means.

Set G to one for eligible mothers and P to one after expansion. The outcome is one if the mother is employed and zero otherwise. Start with the comparison group. Its employment rate rises from sixty to sixty three percent. That gives an intercept of zero point six and a time change of zero point zero three.

Eligible mothers start twenty percentage points lower, at forty percent. Under parallel untreated trends and an unaffected baseline, we expect forty three percent without expansion. We observe forty eight percent. The extra five percentage points give the coefficient on the product of G and P. Substitute both indicators to check each cell. Under our design assumptions this measures the effect of eligibility for the expansion. Participation is a different intervention.

\(\widehat Y=0.60+0.03P-0.20G+0.05GP\)

Comparison group \(0.60\to0.63\). Eligible group starts at \(0.40\).

Without expansion under parallel trends \(0.40+0.03=0.43\).

Observed eligible rate \(0.48\). Extra change \(0.48-0.43=0.05\).

[Rebuild the four means](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=38&v=8323aaf610ab). Choose the group and period. Watch which terms remain.

### 39. Recover all four means from one equation

> **Previous**  The interaction applies only to eligible mothers after expansion.  
> **Next**  What if the groups would have grown at different rates across locations?  

Multiply the fitted probabilities by 100 to express rates in percent. Keep \(G=1\) for eligible mothers and \(P=1\) for the later period.

\(100\widehat Y=60-20G+3P+5GP\)

Substitute each pair of zeros and ones. Why is the interaction the difference in changes?

Group | Before | After | Change
--- | --- | --- | ---
Comparison | ? | ? | ?
Eligible | ? | ? | ?

**Solution**

Group | Before | After | Change
--- | --- | --- | ---
Comparison | 60 | 63 | 3
Eligible | 40 | 48 | 8

Comparison means are 60 and 63. Eligible means are 40 and 48. Subtracting the two changes removes the common three-point shift, leaving the interaction coefficient of 5.

### 40. Different characteristics can imply different untreated changes

> **Previous**  Subtracting the two changes cancels the common shift and leaves the interaction.  
> **Next**  How can both local comparisons be positive while the overall one is negative?  

Unequal starting levels and unequal untreated trends are different issues.

The original Head Start lesson next asks whether eligible and ineligible families are comparable over time. Different baseline employment levels alone do not defeat DiD. The concern is a characteristic that produces different no-expansion changes and is distributed differently across the groups. Location can matter because local labor demand changes. Prior education can matter because employment opportunities change differently by qualification.

Let W denote characteristics measured before the expansion. Conditional parallel trends requires equal untreated average changes within comparable values of W, rather than only for the two groups as a whole. A covariate is simply a variable used to describe or condition the comparison. We must justify why conditioning on the chosen prior characteristics makes this trend assumption credible. A post-expansion variable affected by preschool is a different kind of control.

\(W\): characteristics fixed before intervention.

Conditional trends: \(E[\Delta Y(0)\mid G=1,W]=E[\Delta Y(0)\mid G=0,W]\).

Here the change in Y(0) means the change without expansion.

### 41. Compare within location before averaging across locations

> **Previous**  We can compare untreated trends within groups defined before the policy.  
> **Next**  How much weight should each location get for the eligible group?  

Location A contains 75% of eligible mothers and 25% of comparison mothers. The overall changes are \(0.75(3)+0.25(9)=4.5\) and \(0.25(2)+0.75(6)=5\) points.

First compare mothers within location A. Employment rises three percentage points for the eligible group and two for the comparison group. Subtract to get a one-point difference in differences. Within location B, the two increases are nine and six. Subtract to get three points.

Now suppose 75 percent of the eligible group lives in A, while 25 percent of the comparison group lives there. The two groups' overall changes use different location weights. The eligible change is 4.5 points. The comparison change is five points. Subtracting those overall changes gives minus 0.5 points, even though both within-location contrasts are positive.

What changed? We mixed places with different untreated trends in different proportions. If parallel trends are credible within each location, compare the two groups there first. Now use the eligible group's location weights for both groups. Three quarters of two plus one quarter of six gives a comparison increase of three points. Subtract three from four point five. The difference is now positive, at one and a half percentage points. On the next slide we get the same result by weighting the two local contrasts.

In location A, the difference in employment changes is \(3-2=1\) percentage point.

In location B, the difference in employment changes is \(9-6=3\) percentage points.

Different location mixtures can reverse the unadjusted aggregate comparison.

### 42. Average conditional effects for the treated population

> **Previous**  Different location shares can reverse the sign of the overall comparison.  
> **Next**  Would equal weights describe eligible mothers if most live in rural areas?  

ATT is the average treatment effect on the treated. Here that means mothers exposed to the expansion by eligibility.

A conditional ATT is the intervention's average effect for the treated group at a specified value of W. Call it tau of W. To recover the overall ATT, average those conditional effects using the distribution of W among treated units. Do not automatically use the pooled sample or the comparison group's distribution.

In the two-location example, the eligible-group weights are 0.75 and 0.25. The corresponding average is 0.75 times one plus 0.25 times three, or 1.5 percentage points. Equal weights would give two points and describe another target. Move the eligible-group location share to see how both its target average and the naive group comparison change. The conditional causal interpretation still depends on the within-location assumptions and the availability of suitable comparison observations.

\(\tau(W)\): the conditional effect among treated units at characteristic \(W\).

\(ATT=E[\tau(W)\mid G=1]\).

Example: \(0.75(1)+0.25(3)=1.5\) percentage points.

### 43. Which locations should receive the most weight?

> **Previous**  Using the eligible mothers’ location shares gives an average of 1.5 points.  
> **Next**  Why might adding a location indicator miss a difference in trends?  

Use a new urban and rural comparison. The differences in differences are 8 points in urban areas and 2 in rural areas. Three quarters of eligible mothers live in rural areas.

Assume parallel untreated changes within each area, stable groups and valid comparisons in both areas.

Compute the average for eligible mothers. Compare with equal weights.

**Solution**

The target is \(0.25(8)+0.75(2)=3.5\) points. Equal weights give 5. The population of interest determines the mixture.

### 44. A covariate in levels need not adjust a trend

> **Previous**  Equal weights give rural mothers too little influence in this example.  
> **Next**  Can city growth alone produce an apparent employment effect?  

Decide whether the model represents untreated changes and effect heterogeneity.

Think of W as income measured before expansion. Suppose you put gamma times W in the employment equation for both dates. It contributes the same amount before and after for the same person. When you subtract the two equations, it disappears. The level term cannot describe how the untreated change varies with income.

To allow that variation, model the outcome change as a function of baseline income. In a levels regression, an interaction of baseline income with the post indicator can play the same role under the corresponding specification. Choose a form that represents the untreated trends you think are plausible.

If the policy effect also differs with income, allow that difference and average the conditional effects for the treated population. Check both parts of the equation: which trends it allows and which effect differences it allows.

Time-invariant levels: \(\Delta(\gamma W_i)=0\).

Model the untreated change as a function of pre-treatment W.

Allow appropriate heterogeneity and average for the stated population.

### 45. Why can adding location in levels fail?

> **Previous**  A fixed location shift drops out when we compare changes.  
> **Next**  Can targeting low incomes create a similar problem in a simulation?  

Suppose both groups have the same change within each location. Untreated employment rises 6 points in cities and 2 elsewhere.

Three quarters of the eligible group live in cities, compared with one quarter of the comparison group.

Calculate the unadjusted difference in changes even though the program effect is zero.

Group | Urban share | Rural share | Change
--- | --- | --- | ---
Eligible | 75% | 25% | ?
Comparison | 25% | 75% | ?

**Solution**

Group | Urban share | Rural share | Change
--- | --- | --- | ---
Eligible | 75% | 25% | 5
Comparison | 25% | 75% | 3

Changes average 5 and 3 points. The spurious two-point difference comes from location-specific growth. A fixed location shift cancels in changes. Allow location to affect the time change.

### 46. Repeat the original zero-effect income-targeting experiment

> **Previous**  Unequal city shares create a two-point gap despite a zero effect.  
> **Next**  Who can serve as a comparison below the income cutoff?  

In Q14.3, baseline income helps determine both eligibility and the change without the program. Can we find a gap when the true effect is zero?

The original exercise uses 300 people and targets the lowest-income quarter. We make the timing explicit: define the group using baseline income, before the intervention. In the generated model the true policy effect is zero, while the untreated change depends on baseline income. The 75 targeted people consequently have a different untreated change from the other 225.

The actual Stata estimate from regressing the outcome change on the group indicator is -3.223 in constructed outcome units, with robust standard error 0.142. Adding baseline income only in levels to a balanced panel reproduces the same interaction coefficient. Modeling the change as a linear function of baseline income gives -0.027. That last result uses the deliberately correct linear form in this generated experiment. Before treating it as a general solution, inspect whether comparable incomes are observed in both groups.

The simulation targets 75 of 300 people and sets the true effect to zero.

Untreated changes vary with the baseline income used for targeting.

A correct linear change model and a defensible comparison are different requirements.

```text
. regress dy group, vce(robust)

------------------------------------------------------------------------------
             |               Robust
          dy | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
       group |  -3.222965   .1420669   -22.69   0.000    -3.502547   -2.943384
       _cons |   2.900887   .1026169    28.27   0.000     2.698941    3.102832
------------------------------------------------------------------------------
```

### 47. Similar-group comparisons need overlap

> **Previous**  Income predicts untreated changes, so targeting it produces a misleading gap.  
> **Next**  How can two supporting models help estimate an untreated change?  

An estimator cannot create comparison observations absent from the data.

Overlap means that the characteristics represented among the treated also occur among suitable untreated comparison units. If policy assignment is deterministic at the lowest-income-quarter cutoff, no untreated person has an income below that cutoff in this experiment. Conditioning on exact income therefore does not supply both groups at those values.

The nearly zero adjusted coefficient exploits the known linear trend model to extrapolate across this gap. It is not evidence that flexible adjustment has removed the support problem. In an applied Head Start comparison, examine which household characteristics have suitable comparison observations and what population the evidence can support. A narrow income-threshold design would require its own additional assumptions and analysis. An automated estimator cannot create missing comparison observations.

Overlap for treated characteristics requires comparison observations: \(P(G=0\mid W)>0\).

Deterministic income targeting leaves no comparison observations below its cutoff.

A fitted extrapolation should be justified and labeled as such.

### 48. Doubly robust DiD combines two supporting models

> **Previous**  A strict income cutoff leaves no untreated observations below it.  
> **Next**  Why compare two groups that both received no training?  

With overlap and conditional parallel trends, a doubly robust estimator can remain consistent if either supporting model is correct and the other regularity conditions hold.

To construct the missing untreated change for eligible mothers, use two models. The first predicts the comparison group's change from prior characteristics W. The second estimates the propensity score, the probability of belonging to the eligible group at those same characteristics. The propensity score helps give comparison observations weights that match the eligible population.

In the Stata example, the change model is linear. The group-membership model uses a logistic curve, a smooth S-shaped function that keeps probabilities between zero and one.

Under conditional parallel trends, overlap and the other design and sampling conditions, the estimate can be consistent if either supporting model is correct. That is the meaning of doubly robust. We still need a credible untreated change within W and comparable units in both groups. More flexible models for prediction can be useful, with an inference procedure suited to how they were fitted.

Outcome model: \(m_0(W)=E[\Delta Y\mid G=0,W]\).

Propensity score: \(p(W)=P(G=1\mid W)\).

A logistic membership curve stays between zero and one.

Double robustness concerns the supporting models. Conditional parallel trends and overlap remain assumptions.

### 49. Read the real-data example from the Overleaf lesson

> **Previous**  Double robustness still requires overlap and credible conditional trends.  
> **Next**  What should we check before interpreting an offer of preschool access?  

For the placebo in Q14.13, compare earnings changes for two untreated groups. Run which drdid to check the command. The reference run used version 1.71.

We now reproduce the real-data command in the original DiD deck. Its filter keeps National Supported Work experimental controls and a Current Population Survey comparison sample, dropping actual trainees. The variable experimental identifies the data-source group here. Both retained groups are non-trainees. This is a placebo comparison against a zero training-effect benchmark, rather than an estimate of Head Start or a training-program effect.

We observe the same sixteen thousand four hundred and seventeen people in nineteen seventy five and nineteen seventy eight. The outcome is earnings in each of those years. We also know earnings in nineteen seventy four, before either observation. Those earlier earnings enter as a control, along with age, education and indicators for race, marital status, lack of a degree and Hispanic ethnicity. Including these controls does not by itself establish parallel trends.

The simple difference in earnings changes is about 867.51 in the file's dollar units. The installed doubly robust command gives about minus 901.27, with standard error 393.61. Its ATET label means average treatment effect on the treated, the same target abbreviation as ATT. Here that software label refers to the designated data-source group, not actual training receipt. The nonzero placebo discrepancies call for scrutiny of overlap, the models and the comparison itself.

The National Supported Work (NSW) controls and the Current Population Survey (CPS) sample are both untreated.

Data-source group membership is not actual training receipt.

ATET and ATT name the same treated-group average target.

```text
. drdid re age educ black married nodegree hisp re74, ///
>     ivar(person) time(year) tr(experimental)

------------------------------------------------------------------------------
             | Coefficient  Std. err.      z    P>|z|     [95% conf. interval]
-------------+----------------------------------------------------------------
ATET         |
experimental |
   (1 vs 0)  |  -901.2703   393.6127    -2.29   0.022    -1672.737   -129.8037
------------------------------------------------------------------------------
```

### 50. Separate spillovers, treatment versions and anticipation

> **Previous**  A gap between untreated groups casts doubt on the proposed comparison.  
> **Next**  How could we study training when motivation affects both enrollment and pay?  

Return to Head Start. What does an offered place include, when can families respond, and can the offer affect other families?

The stable unit treatment value assumption, often abbreviated SUTVA, combines two issues: whether one unit's outcome depends on other units' treatment, and whether the intervention being compared is well-defined. In the preschool example, changes in private care prices can affect ineligible families. That is interference, or a spillover, that can change what the comparison group represents.

Different preschool hours or service bundles can also make access mean different interventions. Define the version or policy mix whose effect is wanted. Heterogeneous responses to one defined policy are not themselves a violation. Anticipation is a separate timing issue: parents may change job search before expansion begins. Keep these arguments distinct when defending a DiD. A graph or precise standard error does not replace the institutional explanation.

No interference: other units’ exposure does not change this unit’s potential outcome.

Well-defined treatment: specify the preschool access or service bundle being compared.

No anticipation: the baseline outcome is not already affected by the future intervention.

### 51. What makes an invitation useful?

> **Previous**  The service, timing, and effects on other families all shape the comparison.  
> **Next**  Can a third variable isolate a useful source of price changes?  

How could we study training when motivation affects both enrollment and pay?

Training and earnings may both reflect motivation. Imagine a randomly assigned invitation that encourages some people to enroll. We call the invitation a candidate instrument, a source of variation in training. It must change enrollment. Random assignment helps separate the invitation from motivation. We still need to defend a separate claim. Could the invitation affect earnings even without changing training?

A randomly assigned invitation is a candidate instrument, a source of variation in enrollment. It must change enrollment and be unrelated to omitted causes of pay.

Exclusion means the invitation affects pay only through training. Random assignment alone cannot establish this.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=51&v=8323aaf610ab).

**Practice:** Which feature threatens exclusion even if invitations are randomly assigned?

**Explanation:** A job referral can raise pay without training. Low take-up can weaken the instrument. It is a separate problem.

### 52. From panel comparisons to instrumental variation

> **Previous**  A useful instrument must change the input without providing a separate route to the outcome.  
> **Next**  How would a higher cigarette price affect sales and spending?  

Can a third variable help us separate a change in the input from hidden causes of the outcome?

Panel methods removed a stable unit component, and the DiD discussion made assumptions about missing untreated changes explicit. Neither method automatically removes a time-varying cause of both the regressor and the outcome.

An instrument is an observed variable proposed as a source of regressor variation under additional restrictions. We now ask whether it supplies a useful comparison. It must predict the input. Exclusion rules out other channels to the outcome. Exogeneity requires the instrument to be unrelated to the structural error. The first stage is the regression describing how the endogenous input varies with the proposed instrument and controls. A convincing prediction supplies only the first part of the validity case.

An instrument must predict the input, be unrelated to omitted causes in the outcome equation, and affect the outcome only through the input.

### 53. Do higher cigarette prices reduce sales?

> **Previous**  An instrument can isolate a source of price variation under additional assumptions.  
> **Next**  How do we express cigarette demand in percentage terms?  

A price elasticity measures the local percentage response of sales to a 1% price increase. The graph shows the proposed source of price variation across states.

A state with high cigarette prices may also have stronger attitudes against smoking. An association between price and sales can mix a demand response with those differences.

Before seeing the estimates, predict the sign of the demand elasticity. That is the percentage response of sales to a one percent increase in price. Spending is price times quantity. How far must sales fall to leave spending unchanged?

Our proposed instrument is a sales tax component. We hope to use the price movement it predicts across forty eight states. Write down one way the tax could affect purchases other than through price. Keep that threat beside your prediction as we examine the evidence.

Question: isolate a demand response from other state differences.

IV stands for instrumental variables. Explain why the proposed source of price variation is credible.

[Practice Q14.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.2)

**Practice:** Before looking at the data, predict the sign of demand elasticity. Which value leaves spending unchanged? Write one way the tax could affect sales outside the price channel.

### 54. Define the demand equation and its units

> **Previous**  Spending depends on how much quantity changes when the price rises.  
> **Next**  Does the proposed tax predict a change in cigarette prices?  

A log price slope is an elasticity under the model.

Let log Q be log cigarette packs sold per person and log P the log real price. The structural equation represents the demand relationship we want to learn. Its price coefficient is an elasticity if that structural interpretation is justified: the proportional quantity response to a small proportional price change.

The error includes omitted demand influences. If price responds to those influences, price is endogenous in the demand equation. The observed OLS slope can then differ from the demand elasticity. Calling an equation structural means it is intended to represent an economic relationship with a specified intervention interpretation. Writing that label does not establish identification.

The consumer price index converts the source money prices to a common price scale. This file records its index with a base of one, rather than 100. We therefore divide nominal cents per pack by that recorded index before taking logs. An equivalent base-100 index would be divided by 100 first, just as in the earlier deflation example. Changing a common index base changes a log-price intercept, not the elasticity.

\(\log Q_i=\alpha+\beta\log P_i+u_i\)

Source deflator has base one: real cents per pack equal nominal cents divided by the recorded price index.

### 55. Relevance is the first instrument requirement

> **Previous**  The slope of log sales on log price is a price elasticity in this model.  
> **Next**  Could the tax affect sales through a route that bypasses price?  

The instrument must move the endogenous regressor.

An instrument is a proposed source of regressor variation used to identify the target effect under additional assumptions. In the cigarette example, Z is a sales-tax component measured in real cents per pack. X is log price and Y log quantity. The first stage is the regression describing how log price varies with that tax component and any included exogenous controls.

Relevance means that Z predicts X after those controls: its population first-stage slope is nonzero. The notation pi zero is the intercept, pi one the tax slope and v the first-stage remainder. The first stage gives the scale of price variation associated with the instrument. It does not establish that tax differences are independent of omitted smoking demand or that taxes affect quantity only through the specified price measure. Those are the next requirements.

First stage: \(X=\pi_0+\pi_1Z+v\)

Relevance: \(\pi_1\ne0\)

\(Z\) measures tax in real cents per pack and \(X=\log P\) is log price.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=55&v=8323aaf610ab). Trace the paths and explain why each one is open or blocked.

### 56. Exogeneity and exclusion justify the comparison

> **Previous**  A relevant instrument predicts price after accounting for the other controls.  
> **Next**  How would a tax-funded campaign change the causal diagram?  

The tax predicts prices. Why did the state change the tax? Could the tax also affect cigarette sales without changing prices?

Suppose cigarette sales fall when a tax rises. Before we attribute the fall to higher prices, ask two questions. Why did this state raise its tax? Could the tax change sales through a channel other than price?

First, consider why taxes differ. If states with stronger unobserved anti-smoking attitudes choose different taxes, the tax can be related to omitted demand causes. That threatens instrument exogeneity. Next, ask how a change in the tax affects sales. If it triggers an information campaign that affects sales directly, part of the effect bypasses price. That violates exclusion.

In the simple structural equation, the valid instrument has zero covariance with the error. The diagram helps you explain why that restriction could be credible or could fail. A strong first stage tells us the tax predicts price in this sample. The common-cause and direct-channel questions need separate evidence.

Exogeneity: no instrument relationship with omitted structural demand causes.

Exclusion: no causal instrument-to-quantity channel bypassing price.

Required IV moment: \(\operatorname{Cov}(Z,u)=0\)

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=56&v=8323aaf610ab). Trace the paths and explain why each one is open or blocked.

### 57. Draw the exclusion claim for a cigarette tax

> **Previous**  We need evidence about why taxes change and how they reach sales.  
> **Next**  How do we recover a price response from two tax slopes?  

The proposed instrument is tax. The treatment is price and the outcome is sales. Local demand affects both price and sales.

Draw tax → price → sales and the two arrows from demand. Now add a campaign financed by the tax.

Which new route would threaten exclusion?

**Solution**

Tax → campaign → sales bypasses price if the campaign changes purchases directly. A strong tax–price relation cannot remove that route.

### 58. Derive the simple IV ratio

> **Previous**  A campaign that directly affects sales creates a route around price.  
> **Next**  How much does the outcome change per unit of treatment in this example?  

How much does log quantity \(Y\) move per unit of log price \(X\) induced by the tax \(Z\)? Assume the tax changes price, affects demand only through price and is uncorrelated with the demand error.

Start with the first stage. It describes how the input X, here log price, changes with the tax Z. Its slope is pi one. The reduced form relates the outcome Y, log quantity, directly to Z.

Suppose price has a constant structural slope beta and the tax affects quantity only through price. Also suppose the tax is uncorrelated with the structural error. Then a one-unit difference in tax shifts log price by pi one and shifts log quantity by beta times pi one. The reduced-form slope rho equals that product.

Divide the reduced-form slope by the first-stage slope to recover beta when the first stage is nonzero. In the sample, estimate both slopes using the same controls and observations. One excluded instrument for one endogenous regressor is called just identified. The tax units cancel in the ratio. We obtain log quantity per unit of log price, an elasticity.

First stage: \(X=\pi_0+\pi_1Z+v\) This measures how price responds to the tax.

Reduced form: \(Y=c+\rho Z+\eta,\quad\rho=\beta\pi_1\) This measures how quantity responds. Here \(c\) is the intercept and \(\eta\) is the remaining error.

\(\widehat\beta_{IV}=\widehat\rho/\widehat\pi_1\) Dividing cancels the tax units. Use the same sample and controls in both fits.

### 59. Wald ratio

> **Previous**  Under the instrument assumptions, dividing the slopes cancels the tax units.  
> **Next**  What assumptions would make the ratio a causal slope?  

Try the ratio with a simple numerical example. Use the same instrument change for the outcome and treatment slopes.

A proposed instrument increases treatment by 0.30 units. Its reduced-form outcome coefficient is −0.09. Compute the simple IV ratio and name the conditions behind a causal interpretation.

Use the constant-slope model just derived. Divide the outcome-per-instrument slope by the treatment-per-instrument slope and track the canceled units.

[Practice Q14.8](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.8)

**Practice:** A proposed instrument increases treatment by 0.30 units. Its reduced-form outcome coefficient is −0.09. Compute the simple IV ratio and name the conditions behind a causal interpretation.

### 60. Wald ratio: explanation

> **Previous**  The two changes must refer to the same shift in the instrument.  
> **Next**  What does the ordinary regression of log sales on log price tell us?  

Dividing the two changes expresses the result per unit of treatment.

The ratio is −0.09 divided by 0.30, or −0.30 outcome units per treatment unit. Under the constant-slope structural model, relevance, instrument exogeneity and exclusion justify the causal interpretation. The reduced-form and first-stage regressions must use compatible controls and observations. A strong first stage alone does not establish instrument validity.

Change in the outcome
\(-0.09\)

Change in treatment
\(0.30\)

Outcome units per treatment unit
\(\frac{-0.09}{0.30}=-0.30\)

A causal slope interpretation requires the stated constant-slope model and a relevant, exogenous instrument that satisfies exclusion.

### 61. Inspect the OLS demand comparison first

> **Previous**  The estimated ratio is −0.30 outcome units per treatment unit.  
> **Next**  How much does fitted log price change per real cent of sales tax?  

Return to cigarette sales. Compare the ordinary least squares slope with the instrument-based estimate only after identifying which price variation each uses.

In the command, logq is log cigarette packs sold per person and logp is log real price per pack. The OLS log-price coefficient is minus 1.213, with robust standard error 0.195. This is a fitted log-quantity difference per unit of log price, with the local proportional interpretation developed earlier.

Its negative sign does not show that market price variation identifies demand. Prices can be related to omitted demand conditions. We use this fit as a benchmark before proposing a different source of price variation.

Compare OLS and IV through those sources and their assumptions. Their relative size or statistical significance cannot decide which comparison identifies the demand slope. Both can fail if their respective identifying requirements are not credible.

```text
. regress logq logp, vce(robust)

------------------------------------------------------------------------------
             |               Robust
        logq | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
        logp |  -1.213057   .1945896    -6.23   0.000    -1.604746   -.8213685
       _cons |   10.33892   .9348202    11.06   0.000     8.457229    12.22062
------------------------------------------------------------------------------
```

### 62. Read the actual first stage

> **Previous**  The fitted slope of −1.213 may reflect other forces that affect demand.  
> **Next**  How does the tax slope for log sales compare with the price slope?  

Use salestax as supplied in real cents per pack. The original tax components have already been combined and deflated.

Use the supplied sales tax variable directly. It already measures real cents per pack. The cigarette specific tax was subtracted from total tax before dividing by the price index.

The first stage coefficient is about zero point zero three zero seven three. One extra real cent of sales tax is associated with roughly three percent higher fitted price locally. This supports relevance. Which other state policies might still link taxes to demand?

```text
. regress logp salestax, vce(robust)

------------------------------------------------------------------------------
             |               Robust
        logp | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
    salestax |   .0307289   .0048354     6.35   0.000     .0209956    .0404621
       _cons |   4.616546   .0289177   159.64   0.000     4.558338    4.674755
------------------------------------------------------------------------------
```

### 63. Read the reduced form using the same controls and sample

> **Previous**  The estimated tax slope for log price is about 0.0307 per real cent.  
> **Next**  Where do fitted price and observed price enter two-stage least squares?  

Divide log sales per real cent of tax by log price per real cent of tax. The tax units cancel.

The reduced-form coefficient on the tax measure is -0.03330. It describes how log sales vary with the proposed instrument. Dividing it by the first-stage coefficient yields about -1.084, the simple IV price coefficient.

The reduced form is informative about the policy–outcome relation, but interpreting that relation as a price mechanism requires exclusion and the other IV assumptions. If tax affects sales through another route, the ratio mixes that route with the price effect. The two component regressions therefore help explain the empirical strategy without proving its validity.

```text
. regress logq salestax, vce(robust)

------------------------------------------------------------------------------
             |               Robust
        logq | Coefficient  std. err.      t    P>|t|     [95% conf. interval]
-------------+----------------------------------------------------------------
    salestax |  -.0332974   .0102541    -3.25   0.002    -.0539378    -.012657
       _cons |   4.717449   .0650586    72.51   0.000     4.586493    4.848405
------------------------------------------------------------------------------
```

### 64. What the two stages actually fit

> **Previous**  The ratio of the two tax slopes gives a price elasticity near −1.084.  
> **Next**  How different are the two residuals in a simple sales example?  

Two-stage least squares (2SLS) uses fitted log price for the slope calculation and actual log price for the structural residual.

Use C for the included exogenous controls. Gamma times C stands for the sum of those controls multiplied by their coefficients. In the first stage, regress log price on the tax and those controls. Save the fitted log price. Then regress log quantity on the fitted price and the same controls. That explains the coefficient from two-stage least squares.

Now consider its uncertainty. In the structural equation, subtract the fitted intercept, control terms and estimated slope times actual price from the observed outcome. That gives the structural residual. The manual second-stage regression uses fitted price in its residual instead. Its ordinary OLS standard error uses the wrong calculation for the structural coefficient.

Use the dedicated IV command with the covariance option appropriate for the sample. The two stages help you reproduce the estimate and see where it comes from. Use the structural model to report its uncertainty.

\(C\) lists the included exogenous controls. The term \(\gamma C\) weights each control by its coefficient and adds the products.

First stage
\(\widehat X=\widehat E_{\mathrm{linear}}(X\mid Z,C)\)

Structural residual
\(\widehat u=Y-\widehat\alpha-\widehat\beta X-\widehat\gamma C\)

Two-stage least squares uses the variation predicted by the instruments. IV inference uses the structural residuals.

### 65. Which residual belongs to the structural equation?

> **Previous**  Fitted price supplies the variation, and actual price enters the demand residual.  
> **Next**  How should we calculate uncertainty when the two residuals differ?  

To isolate the residual calculation, use prices and sales in levels. Fitted price is 10, observed price is 12, and sales are 70. Use an intercept of 100 and slope \(-2\).

Calculate the two residuals using fitted and observed price.

Which residual estimates the disturbance in the demand equation?

**Solution**

The fitted-price residual is \(70-(100-20)=-10\). The structural residual is \(70-(100-24)=-6\). This distinction is one reason ordinary second-stage uncertainty is inappropriate.

### 66. Use the dedicated IV estimator for uncertainty

> **Previous**  In this example, actual price gives a residual of −6 and fitted price gives −10.  
> **Next**  Can an ordinary second-stage regression give us the right standard error?  

Manual fitted-regressor OLS is not enough for valid IV SEs.

The manual second stage uses fitted log price. The structural residual uses actual log price. Subtract the structural residual from the manual one. The difference equals the estimated price slope times the unexplained part of price from the first stage.

Those residuals generally differ. Use the dedicated instrumental variables command with the appropriate variance option. Matching the slope by hand does not validate the ordinary second stage standard error.

ivregress 2sls logq (logp = salestax), vce(robust)

For log price \(X\), manual minus structural residual \(=\widehat\beta(X-\widehat X)\).

### 67. Two stages and uncertainty

> **Previous**  The instrumental variables estimator uses the structural residual for inference.  
> **Next**  Why do we need a separate calculation for the standard error?  

Which error belongs in the structural equation after the first stage?

Suppose you regress the outcome on the fitted values from the first stage. The coefficient agrees with two stage least squares. Why might the ordinary standard error from that regression still be wrong?

Compare actual X with first-stage fitted X in the residual. The variance calculation must correspond to the structural estimating problem.

[Practice Q14.10](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.10)

**Practice:** Why not report ordinary OLS standard errors from regressing y on first-stage fitted x?

### 68. Two stages and uncertainty: explanation

> **Previous**  Matching the fitted slope alone leaves the uncertainty calculation unsettled.  
> **Next**  Does the dedicated estimator reproduce the ratio of the two tax slopes?  

A fitted treatment can recover the slope without giving the correct ordinary regression standard error.

The second-stage fitted regressor is generated, and the relevant structural residual and variance calculation differ from the naive second-stage OLS calculation. Use a proper IV estimator such as ivregress 2sls with a justified covariance option.

The second-stage fitted regressor is generated, and the relevant structural residual and variance calculation differ from the naive second-stage OLS calculation. Use a proper IV estimator such as ivregress 2sls with a justified covariance option.

### 69. Compare the actual IV coefficient with its ratio

> **Previous**  The usual second-stage formula uses a different residual from the demand model.  
> **Next**  How does holding real income fixed change the price estimate?  

The do-file verifies equality before rounding.

The IV price coefficient is -1.084, with robust SE 0.312. The dedicated estimator matches the reduced-form divided by first-stage ratio, and the do-file checks the difference numerically before any rounded display.

The IV estimate has more sampling uncertainty than the OLS benchmark here. That is not an automatic reason to prefer OLS if OLS uses endogenous price variation. The relevant question is whether the proposed instrument provides a credible, informative comparison for the economic target. A precise biased benchmark does not remove the need to evaluate the instrument.

```text
. ivregress 2sls logq (logp=salestax), vce(robust)

------------------------------------------------------------------------------
             |               Robust
        logq | Coefficient  std. err.      z    P>|z|     [95% conf. interval]
-------------+----------------------------------------------------------------
        logp |  -1.083587   .3122036    -3.47   0.001    -1.695495    -.471679
       _cons |   9.719877   1.496143     6.50   0.000      6.78749    12.65226
------------------------------------------------------------------------------
```

### 70. Included exogenous controls belong in the IV specification

> **Previous**  The price coefficient is about −1.084 with a robust standard error of 0.312.  
> **Next**  How can we reproduce the income-adjusted estimate from the two tax slopes?  

They help define the same conditional comparison in both stages.

The new variable logincome is the natural log of real income per person. Adding it as an exogenous control gives an IV price coefficient of about minus 1.143. In this command, logincome appears outside the parentheses. The part in parentheses names the endogenous price variable and its excluded tax instrument.

The included income control enters both the price prediction and the structural quantity equation through the two-stage least-squares setup. If you reconstruct the stages manually, use the same income control and observations in both.

Income adjustment can account for observed demand differences under the model. It does not prove instrument exogeneity. Explain its timing and why it is a suitable control. The tax must still supply price variation that satisfies the instrument restrictions after that adjustment.

```text
. ivregress 2sls logq logincome (logp=salestax), vce(robust)

------------------------------------------------------------------------------
             |               Robust
        logq | Coefficient  std. err.      z    P>|z|     [95% conf. interval]
-------------+----------------------------------------------------------------
        logp |  -1.143375   .3604805    -3.17   0.002    -1.849904   -.4368463
   logincome |   .2145153   .3018477     0.71   0.477    -.3770953    .8061258
       _cons |   9.430658   1.219402     7.73   0.000     7.040675    11.82064
------------------------------------------------------------------------------
```

### 71. Hold income fixed in both supporting IV regressions

> **Previous**  With log income included, the estimated elasticity is about −1.143.  
> **Next**  Would changing tax units from cents to dollars change the ratio?  

Use unrounded slopes. Dividing the printed numbers gives only an approximation to the controlled ratio.

Suppose log real income belongs in demand and is exogenous. Hold it fixed in the price first stage, the quantity reduced form and the structural equation. Keep the same forty eight states.

Divide the tax slope for log sales by the tax slope for log price. With unrounded inputs we get an elasticity of about minus one point one four three four. The printed slopes are rounded, so a calculator may differ in the last digits. Use the dedicated instrumental variables fit for uncertainty. Adding income does not settle the exclusion question.

Use the same exogenous income control and 48 states in every supporting equation.

In \(\widehat r_Z/\widehat\pi_Z\), the numerator is the tax slope for log sales and the denominator the tax slope for log price.

Read the dedicated IV result for its uncertainty.

```text
. ivregress 2sls logq logincome (logp=salestax), vce(robust)

------------------------------------------------------------------------------
             |               Robust
        logq | Coefficient  std. err.      z    P>|z|     [95% conf. interval]
-------------+----------------------------------------------------------------
        logp |  -1.143375   .3604805    -3.17   0.002    -1.849904   -.4368463
   logincome |   .2145153   .3018477     0.71   0.477    -.3770953    .8061258
       _cons |   9.430658   1.219402     7.73   0.000     7.040675    11.82064
------------------------------------------------------------------------------
```

### 72. Instrument scaling does not change the simple ratio

> **Previous**  The two regressions need the same income control and the same 48 states.  
> **Next**  Whose attendance changes when a training place is offered?  

Multiply every tax value by the same nonzero conversion factor \(c\). Both tax slopes are then divided by \(c\).

If an instrument is multiplied by one hundred, its first-stage and reduced-form slopes are each divided by one hundred. Their ratio is unchanged in the matching simple IV model. This is a useful numerical check when two data sources report a tax in different units.

Scaling does not solve a weak or invalid instrument. It changes labels and coefficient magnitudes in component regressions, not the underlying source of variation. Keep those units explicit so that an apparently huge or tiny first-stage coefficient is not mistaken for evidence about strength or economic importance.

\(\dfrac{\widehat\rho/c}{\widehat\pi_1/c}=\dfrac{\widehat\rho}{\widehat\pi_1}\) for nonzero \(c\)

### 73. Whose treatment changes when encouragement changes?

> **Previous**  Changing units rescales both tax slopes by the same factor.  
> **Next**  Whose treatment effect can the offer identify if effects differ?  

Switch from cigarette prices to a randomly assigned training offer. Assume the offer never discourages attendance. Who changes attendance when offered a place?

For a separate constructed example, randomly assign an offer of a training place. Z is the zero-or-one offer and D is zero-or-one attendance. A complier attends if offered but does not attend without the offer. An always-taker attends either way. A never-taker attends neither way. A defier would attend only without the offer.

Picture ten people with no defiers. Three always attend, three attend only if offered, and four never attend. Without an offer, three attend. With the offer, six attend. The three who switch account for the entire change in attendance.

Monotonicity rules out defiers for this direction of encouragement. It does not require everyone to attend or every effect to be positive. Suppose the offer raises attendance from 0.30 to 0.60 and raises average scores by 0.90 points. We next explain whose causal effect the ratio three can represent under the additional assumptions.

Compliers: attend only if offered. Always-takers/never-takers: unchanged attendance.

Let \(D(z)\) be the person’s attendance under offer status \(z\). Monotonicity requires \(D(1)\ge D(0)\) for every person.

Constructed ratio: \(0.90/(0.60-0.30)=3\) score points.

### 74. With heterogeneous effects, say whose response IV identifies

> **Previous**  Three of the ten people in this example attend only when offered a place.  
> **Next**  What if an offer raises participation from 40% to 60%?  

Keep the random offer and assume it changes scores only through attendance. With no spillovers or discouraged participants, whose average effect do we learn?

Heterogeneous effects are effects that differ across individuals. Return to the randomly assigned training offer. Assume relevance, exclusion of a direct offer effect, no relevant spillovers and monotonicity. Also assume consistency: each person's observed outcome equals the potential outcome for the attendance status that person actually receives.

Under these assumptions, the offer-induced attendance difference is the fraction of compliers. Always-takers and never-takers do not change attendance. Under exclusion, they therefore do not contribute an offer-induced outcome change. The outcome difference comes from the compliers whose attendance changes.

Divide the outcome difference by the attendance difference. The ratio identifies the compliers' average treatment effect, called the local average treatment effect or LATE. In our constructed example it is three score points for that group.

That target need not equal the average effect for everyone. Nor does this binary attendance interpretation transfer unchanged to continuous cigarette prices. The cigarette result needs its structural slope and heterogeneity assumptions. State whose response the instrument and model support.

LATE: average treatment effect for compliers under the binary-IV assumptions.

An IV population is determined by the instrument and the maintained model.

### 75. Who contributes to the encouragement effect?

> **Previous**  Under the stated assumptions, the ratio identifies the average for compliers.  
> **Next**  Why is the ratio fragile when the first stage is weak?  

Try a different training program. With randomly assigned offers, participation is 60% with an offer and 40% without one. The average score is two points higher with an offer.

Assume no one is discouraged, no spillovers and effects of the offer only through participation.

What share changes participation and what effect does the ratio recover?

**Solution**

The participation change is 0.20. The ratio \(2/0.20=10\) points is the average effect for people induced to participate under these assumptions. It need not apply to everyone.

### 76. Weak instruments make the ratio fragile

> **Previous**  In this example, the offer changes attendance for one person in five.  
> **Next**  How much can a tiny change in participation move the ratio?  

Return to the ratio \(-0.09/0.30\). After shrinking both slopes tenfold, hold the numerator at \(-0.009\). Denominators of \(0.01\) and \(0.05\) give \(-0.90\) and \(-0.18\).

An instrument is weak when the first stage provides little information about the input after controls. Divide minus zero point zero nine by zero point three. The ratio is minus zero point three. Now shrink both slopes by a factor of ten.

Hold the new numerator at minus zero point zero zero nine. A small sampling change can move the denominator from zero point zero three to zero point zero one or zero point zero five. The ratios are minus zero point nine and minus zero point one eight. Normal approximations can be unreliable here.

In the first stage test the coefficients on the excluded instruments while keeping the controls. With one excluded instrument and the same variance estimate, the first stage F statistic equals the square of the t statistic for that instrument. Strength, exclusion and exogeneity each need their own evidence.

Start with \(-0.09/0.30=-0.30\). Shrink both slopes by a factor of ten.

The robust F statistic tests the excluded tax slope. Partial R-squared measures how much remaining price variation tax explains after the other controls.

Instrument strength, exclusion and exogeneity each require separate evidence.

[Simulate a weaker first stage](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=76&v=8323aaf610ab). Hold the sample size fixed and reduce the first-stage slope. Compare the spread of IV and OLS estimates and count the extreme estimates outside the plot.

```text
. estat firststage

  First-stage regression summary statistics
  --------------------------------------------------------------------------
               |            Adjusted      Partial       Robust
      Variable |   R-sq.       R-sq.        R-sq.       F(1,45)   Prob > F
  -------------+------------------------------------------------------------
          logp |  0.6389      0.6228       0.5009       44.7305    0.0000
  --------------------------------------------------------------------------
```

### 77. How can a small first stage amplify a tiny error?

> **Previous**  A small denominator can magnify sampling error in the estimated slopes.  
> **Next**  Can we rule out unchanged cigarette spending at fixed income?  

Try two small changes in a training example. The estimated score difference is 0.02 in both cases. Compare participation changes of 0.20 and 0.01.

Calculate both ratios. Then reduce each denominator by 0.005.

Which result is most fragile and why?

First stage | Initial ratio | Revised first stage | New ratio
--- | --- | --- | ---
0.20 | ? | 0.195 | ?
0.01 | ? | 0.005 | ?

**Solution**

First stage | Initial ratio | Revised first stage | New ratio
--- | --- | --- | ---
0.20 | 0.10 | 0.195 | 0.103
0.01 | 2 | 0.005 | 4

The first ratio moves from 0.10 to about 0.103. The second moves from 2 to 4. A denominator near zero makes conventional approximations unreliable.

### 78. A weak-instrument-robust test asks a stated coefficient question

> **Previous**  Halving the smaller denominator doubles the estimated effect.  
> **Next**  How would a direct tax effect change the implied price elasticity?  

Return to cigarette demand. At fixed income, spending \(PQ\) has elasticity \(1+\beta\). Can we rule out unchanged spending even if the instrument is weak?

Why test minus one? Spending is price times quantity. A one percent price rise leaves spending unchanged if quantity has unit elasticity. With income held fixed, our estimated demand elasticity predicts about zero point one four percent less spending locally. The usual price row tests a zero slope.

Under the null of unit elasticity, add log price to log quantity. Test that restriction by asking whether tax predicts this adjusted outcome after controlling for income. This is the Anderson Rubin test. It still requires a valid instrument and suitable inference, but it can handle a weak first stage.

Its p value is about zero point six nine. We cannot rule out unchanged spending. That does not prove unit elasticity or establish the validity of the instrument.

Unit elasticity implies \(\beta=-1\). The controlled estimate is \(-1.143375\).

Test the tax coefficient after adjusting the outcome to \(\log Q+\log P\) and controlling for log income.

Anderson–Rubin \(p=0.6914\). Exogeneity and exclusion still need justification.

[Change the demand elasticity](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=78&v=8323aaf610ab). Which elasticities predict falling spending?

```text
. estat weakrobust, betanull(-1)

Test robust to weak instruments
Model VCE: Robust

 ( 1)  logp = -1

Anderson–Rubin chi2(1) =   0.16
           Prob > chi2 = 0.6914

Note: Anderson–Rubin test reported by
      default because model is just
      identified.
```

### 79. How sensitive is IV to an excluded tax channel?

> **Previous**  The test leaves a price elasticity of −1 compatible with the data.  
> **Next**  Which extra arrow would challenge the claim that tax acts only through price?  

Treat an assumed exclusion violation as a sensitivity scenario, not an estimate.

The IV DAG rules out a direct tax-to-quantity route that bypasses price. For a sensitivity exercise, let gamma be the quantity-equation slope of that extra tax channel. Let pi be the controlled tax-to-log-price slope and r the controlled reduced-form quantity slope. Under this additive extension, the reduced form combines beta times pi with gamma.

If gamma is zero, division gives the original controlled elasticity, about -1.143. If we instead assume gamma is 0.005 log-quantity units per real cent of tax, subtract that channel before dividing, giving about -1.326.

What if the direct effect were negative instead? Subtracting a negative number brings the implied elasticity closer to zero. Only the assumed direct channel has changed.

Move the control to compare such assumptions. Gamma is not estimated by this calculation. The graph shows how a direct channel would change the interpretation while leaving the first stage strong. It does not cover every possible threat to instrument exogeneity.

Extended reduced form: \(r=\beta\pi+\gamma\).

Assumption-based sensitivity: \(\beta(\gamma)=(r-\gamma)/\pi\).

We assume a value for the direct channel and estimate the supporting regression slopes from the data.

**Practice:** Is the direct-channel value gamma estimated by this exercise?

**Explanation:** No. It is an explicitly assumed sensitivity value.

### 80. DAG practice: challenge exclusion with one extra arrow

> **Previous**  Each value of the direct tax effect is an assumption in the sensitivity analysis.  
> **Next**  Why can a strong first stage coexist with a violation of exclusion?  

First turn off the direct tax channel. Trace the route through price. Then turn the direct channel back on and compare the two routes to sales.

The tax instrument predicts cigarette price. Add a direct tax-to-quantity arrow that bypasses price. Could the first stage stay strong? Why would dividing the reduced form by the first stage then fail to isolate the intended price elasticity?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&mode=class&page=80&v=8323aaf610ab). Trace the paths and explain why each one is open or blocked.

**Practice:** The tax instrument predicts cigarette price. Add a direct tax-to-quantity arrow that bypasses price. Could the first stage stay strong? Why would dividing the reduced form by the first stage then fail to isolate the intended price elasticity?

### 81. DAG practice: challenge exclusion with one extra arrow: explanation

> **Previous**  The diagram asks whether tax can reach sales along more than one route.  
> **Next**  How should we compare the price results with and without income controls?  

A direct path from tax to sales undermines the exclusion restriction.

The first stage can remain strong because the tax-to-price arrow has not disappeared. Relevance does not rule out a second route from the instrument to quantity that bypasses price.

The reduced-form instrument association would combine the price channel and that additional direct channel. Dividing by the first stage no longer isolates the price response under the original exclusion argument. Use the graph to name a concrete institutional threat and assess it separately from the numerical strength of the first stage.

The first stage can remain strong because the tax-to-price arrow has not disappeared. Relevance does not rule out a second route from the instrument to quantity that bypasses price. The reduced-form instrument association would combine the price channel and that additional direct channel. Dividing by the first stage no longer isolates the price response under the original exclusion argument. Use the graph to name a concrete institutional threat and assess it separately from the numerical strength of the first stage.

### 82. Reconstruct IV and assess the instrument separately

> **Previous**  A tax can predict price and still influence smoking through another channel.  
> **Next**  Does either model rule out unchanged spending?  

Rebuild the two price elasticities from the state data. Use the same 48 states in every fit and match the income controls within each ratio.

Return to your prediction about demand and spending. Reconstruct the elasticity by dividing the tax slope for log sales by the tax slope for log price. Use unrounded estimates. Now hold log real income fixed in both equations and repeat on the same states.

Test unit elasticity separately in each model. Can you defend a fall in demand more confidently than a fall in spending? Explain why a strong first stage cannot rule out the other route you proposed for the tax to affect sales.

[Practice Q14.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.2)

**Practice:** Add log real income to the first stage, reduced form and IV equation, using the same 48 states. Verify the controlled ratio and compare the elasticity with the original no-income result. Keep your commands, log, output and interpretation. Would a 1% price rise reduce spending? Test unit elasticity separately in each specification. Revisit your predicted sign, spending threshold and exclusion threat. Use unrounded slopes.

### 83. Reconstruct IV and assess the instrument separately: explanation

> **Previous**  Both models need a spending test and a separate case for the tax instrument.  
> **Next**  Could a training reminder affect employment without changing attendance?  

The first stage and reduced form must use the same sample and controls.

Without income, the ratio gives an elasticity of about minus one point zero eight. Under a strong first stage and valid instrument, our test statistic for minus one is about minus zero point two seven. The interval includes minus one.

With income held fixed, the estimate is about minus one point one four. The Anderson Rubin test also leaves unit elasticity plausible. We cannot rule out unchanged spending. Taxes could still reflect different attitudes toward smoking or other policies. A strong first stage cannot resolve those concerns.

Original IV elasticity: \(-1.083587\).

Income-controlled IV: \(-1.143375\), robust SE \(0.360481\).

Unit elasticity remains plausible. Original \(z\approx-0.268\). Controlled Anderson–Rubin \(p=0.6914\).

Use the same controls and states in both stages. Justify exclusion separately.

### 84. Next, change the outcome from a level to a probability

> **Previous**  Both estimates are compatible with unchanged spending under the model assumptions.  
> **Week 15**  How can we model mortgage denial and keep probabilities in range?  

Use one arrow for each direct effect in the story. Explain each route before you check the drawing.

Test your instrument argument on a new story. A random reminder changes course attendance. Prior experience affects both attendance and employment. Attendance can affect employment too. Draw these arrows before checking your work.

Now suppose the reminder also provides job leads. Add one arrow. Explain which assumption is at risk even though the reminder was random.

Our next outcome is also a zero or one event. We will compare mortgage denial models on a probability scale. The same distinction matters there. A convincing prediction and a credible causal effect answer different questions.

First draw the original reminder story. Then consider the added job leads.

Next week, compare models for a zero-or-one outcome on the probability scale.

[Practice Q14.12](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.12)

**Practice:** A training provider randomly chooses which job seekers receive a reminder about a course. The reminder changes attendance. Attending the course affects employment three months later. Previous job experience influences both attendance and later employment. The reminder gives the time and location of the course. Under this story it can affect employment only by changing attendance. Draw and label a DAG for reminder, attendance, previous experience and employment. Trace the path that can confound a comparison of people who attend and people who do not. Now suppose the reminder also gives job leads that help recipients find work even at the same attendance. Add the arrow that represents this change. Which condition for using the reminder as an instrument does it threaten?

## Appendix

Further examples, practice and technical derivations for study after class.

### 85. First differences

> **In class**  The reminder example links a causal path to a yes-or-no employment outcome.  
> **Next**  Why does a common semester effect survive differencing?  

Subtract the earlier grade equation from the later one, one term at a time.

In \(GPA_{it}=\beta\,season_{it}+\alpha_i+\lambda_t+u_{it}\) for two semesters, write the differenced equation and say what disappears.

Begin with the same student in both semesters. Which terms must have exactly the same value on both dates? Which ones could change? Keep the common semester change when you write the difference.

[Practice Q14.5](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.5)

**Practice:** In \(GPA_{it}=\beta\,season_{it}+\alpha_i+\lambda_t+u_{it}\) for two semesters, write the differenced equation and say what disappears.

### 86. First differences: explanation

> **Previous**  The comparison follows the same student across two semesters.  
> **Next**  How does two-stage least squares combine several instruments?  

A stable student effect drops out. A change common to all students can remain.

\(\Delta GPA_i=\beta\Delta season_i+\Delta\lambda+\Delta u_i\). The time-invariant \(\alpha_i\) disappears, as do coefficients on time-invariant regressors. Semester effects do not disappear. With two periods they become a common intercept. Time-varying confounding can remain.

\(\Delta GPA_i=\beta\Delta season_i+\Delta\lambda+\Delta u_i\). The time-invariant \(\alpha_i\) disappears, as do coefficients on time-invariant regressors. Semester effects do not disappear. With two periods they become a common intercept. Time-varying confounding can remain.

### 87. Two-stage least squares projects regressors onto the instrument space

> **Previous**  A stable student baseline cancels while the shared semester change remains.  
> **Next**  Could nearby school availability affect scores beyond school attendance?  

Rank here means that instrument predictions supply enough separate variation to distinguish the structural slopes.

Let X contain the endogenous regressor, the exogenous controls and the intercept in the outcome equation. Let Z contain the exogenous controls, the intercept and the excluded instruments. The projection matrix P sub Z maps each column of X to its fitted values from its regression on Z. Two-stage least squares uses those fitted regressor columns to estimate the outcome coefficients.

The matrix expression is X prime P sub Z X inverse times X prime P sub Z y, when the required rank condition holds. Orthogonality of instruments to the structural error supplies the identifying moments. Rank supplies sufficient instrument-predicted variation. The second-stage numerical coefficient identity does not justify ordinary OLS standard errors computed as though the first-stage fits were fixed observed regressors. Use the dedicated IV covariance estimator.

\(\begin{aligned}P_Z&=Z(Z^\prime Z)^{-1}Z^\prime\\[2pt]\widehat X&=P_ZX\end{aligned}\)

\(\widehat\beta_{\mathrm{2SLS}}=(X^\prime P_Z X)^{-1}X^\prime P_Zy\)

Population moments: \(E[z_iu_i]=0\), with the required rank condition.

### 88. School availability illustrates the exclusion question

> **Previous**  The predictions must vary enough to distinguish the slopes we want to estimate.  
> **Next**  What if a nearby school predicts less attendance at that type of school?  

A plausible first stage can still leave another route to the outcome.

Suppose nearby single-sex school availability predicts attendance at that school type, and the outcome is a student's score. Relevance asks whether availability actually moves attendance. Exclusion asks whether availability affects scores only through the attendance measure in the equation.

Residential choice, local resources or school competition may create other relationships. Family preferences can also relate availability to unobserved motivation. Discuss these mechanisms explicitly instead of treating geographical proximity as automatically random. A useful IV proposal identifies the potential violation and explains what institutional evidence or controls could make the assumption more credible.

Suppose nearby single-sex school availability predicts attendance at that school type, and the outcome is a student's score.

Residential choice, local resources or school competition may create other relationships.

### 89. Unexpected first-stage sign

> **Previous**  Residential choices and school resources can also connect availability to scores.  
> **Next**  Which checks are useful when the first-stage sign is unexpected?  

Would a negative first stage still change the treatment received?

School availability predicts less attendance at the intended school type. Is a negative first-stage coefficient alone proof that IV is invalid?

In this separate school-attendance example, relevance asks for a nonzero slope. Investigate an unexpected sign without confusing it with a test of exclusion.

[Practice Q14.9](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=14&q=14.9)

**Practice:** School availability predicts less attendance at the intended school type. Is a negative first-stage coefficient alone proof that IV is invalid?

### 90. Unexpected first-stage sign: explanation

> **Previous**  A negative first stage means attendance moves in the opposite direction.  
> **Next**  How does predicted treatment variation enter the precision calculation?  

The sign tells us the direction. The size and precision tell us how much information the first stage provides.

A negative slope can still predict attendance. Relevance requires a first stage slope different from zero. Either sign can satisfy this condition. If the sign surprises you, check the coding and ask how schools and families made their choices. The sign alone tells us very little about exclusion or whether the instrument is related to the outcome error.

No. Relevance requires a nonzero first stage, not a prescribed positive sign. An unexpected sign should prompt checks of coding, selection, theory and strength. It does not by itself prove or disprove exclusion or exogeneity.

### 91. The simple IV precision formula shows the cost of a weak first stage

> **Previous**  Check the coding, selection, and strength before interpreting a surprising sign.  
> **Next**  Do extra instruments automatically make the result more credible?  

\(SST_X\) is the total squared deviation of \(X\) from its mean. With controls, ask how much remaining variation the instrument explains.

Consider independent observations, a single instrument Z, one input X and an intercept. Assume a relevant instrument, a mean zero structural error uncorrelated with the instrument, and a constant second moment of the error given the instrument.

Under the usual strong identification approximation, divide that second moment by the centered sum of squares of X times the first stage R squared. Little predicted input variation raises this variance. When identification is weak, use an appropriate test such as Anderson Rubin. Keep strength, instrument validity and the accuracy of the approximation separate.

Instrument \(Z\), structural error \(u\). Assume relevance, \(E[u]=E[Zu]=0\) and \(E[u^2\mid Z]=\sigma_u^2\).

Simple homoskedastic strong-IV approximation: \(\operatorname{Var}(\widehat\beta_{IV})\approx\sigma_u^2/[SST_X R_{X,Z}^2]\).

Instrument validity, first-stage strength and the validity of an inference approximation are distinct.

### 92. A larger instrument set adds assumptions as well as information

> **Previous**  Less explained variation can make the estimated slope less precise.  
> **Next**  What evidence should a policy reader see before trusting an instrument?  

Count excluded instruments only after checking that their predictions supply enough independent variation for all endogenous inputs.

An excluded instrument appears in the first stage but is excluded from the structural outcome equation except through the endogenous regressors. A model is overidentified when there are more such instruments than endogenous regressors. Extra instruments can supply additional variation, but each needs a substantive validity argument and may be weak.

An overidentification test checks whether the instrument moment restrictions are mutually compatible with the maintained model. A nonrejection does not prove every instrument valid: the test can have little power, meaning a low probability of detecting a particular violation. Some violations can also be shared across instruments. Keep the present one-instrument application transparent, and explain the distinct economic argument for any proposed additional instrument before using a larger set.

Overidentified: more excluded instruments than endogenous regressors.

A compatibility test cannot certify all substantive instrument assumptions.

### 93. Write the IV argument as a chain of evidence

> **Previous**  Each additional instrument brings assumptions that a statistical test cannot verify.  
> **Week 15**  How can we model mortgage denial and keep probabilities in range?  

Separate relevance, exclusion, estimation and inference.

Begin with the endogenous comparison and the omitted forces that threaten OLS. Explain how the instrument changes the regressor, why another direct outcome route is ruled out and why the instrument is not tied to the structural error. Then show the first stage, reduced form and IV result with units and uncertainty.

This sequence helps a policy reader assess the strategy rather than treat 2SLS as a label for causality. State what remains uncertain about the instrument. An honest limitation can identify the next useful source of institutional evidence or data, even if the current estimate is statistically precise.

Begin with the endogenous comparison and the omitted forces that threaten OLS.

This sequence helps a policy reader assess the strategy rather than treat 2SLS as a label for causality.

## Worked example · What would have happened without the policy?

**Class slide 33**  Transfer the employment comparison to test scores. The numbers now measure points on a test.

A treated district’s score rises from 40 to 48. A comparison district rises from 60 to 63. Assume no spillovers or early effects and parallel untreated trends, meaning equal changes on average without the policy.

Should we credit the policy with all eight points?

Follow the same two districts over time. The treated district gains eight points, but the comparison district gains three, leaving a difference of five points.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=14&slide=21&v=8323aaf610ab&study=a8d9f2549e7f#example)

**Next**  What if eligible mothers would have gained two extra points anyway?
