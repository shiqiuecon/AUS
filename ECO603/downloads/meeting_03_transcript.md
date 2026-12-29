# 03. Multiple regression: estimation and omitted variables

Explain why an estimate changes when the controls change.

## Full class

### 01. What does holding other things fixed mean?

Show the comparison left after observed controls are removed.

The simple regression compared district scores using staffing alone. Now we introduce multiple regression: include more than one explanatory variable in the same fitted equation. Adding language composition and income lets us describe staffing differences while holding those measured characteristics fixed in the model.

We will first define the longer equation, explain its fitting rule and derive why adding a regressor can change a slope. We then check those ideas in the actual district data. In the next lesson, partialling out will make the adjusted comparison visible by removing the fitted contributions of the controls. A coefficient calculation and its causal policy interpretation will continue to require separate arguments.

### 02. The full model sets the target coefficient

If one column is twice another, only their combined contribution can be learned. This is perfect multicollinearity.

Let Y be district score, X students per teacher, Z English-learner share and W income. In the population equation, beta one describes the model's mean score difference for a one-unit staffing difference at fixed Z and W when the mean error is zero at each combination of inputs. The sample estimates that unknown coefficient.

A separate coefficient also needs separate variation. If a regressor is exactly a linear combination of the others, the same fitted values can be produced by different coefficient choices. This is perfect multicollinearity. Use the same districts for all variables and state the population mean assumption before interpreting the estimate. A causal hiring effect additionally needs the intervention and assignment argument.

\(Y_i=\beta_0+\beta_1X_i+\beta_2Z_i+\beta_3W_i+u_i\)

\(E(u_i\mid X_i,Z_i,W_i)=0\) for the stated mean model

### 03. What does a fixed comparison hold constant?

Use an illustrative score equation \(700-0.5X+2Z\). Here \(X\) is pupils per teacher and \(Z\) is income in thousands.

Move from \((X,Z)=(18,20)\) to \((20,20)\).

Now move instead to \((20,23)\). Why does the sign change?

Comparison | Initial | Staffing only | Both change
--- | --- | --- | ---
Ratio | 18 | 20 | 20
Income | 20 | 20 | 23
Fitted score | ? | ? | ?

**Solution**

Comparison | Initial | Staffing only | Both change
--- | --- | --- | ---
Ratio | 18 | 20 | 20
Income | 20 | 20 | 23
Fitted score | 731 | 730 | 736

The first fitted change is \(-1\). In the second, income adds six points and the net change is \(+5\). Only the first isolates the staffing term.

### 04. Can the file support that comparison?

The only poor districts have ratios 22 to 26. The only rich districts have ratios 14 to 18.

A board asks about reducing the ratio from 24 to 16 for a poor district.

Which part of the proposed comparison comes from the fitted equation alone?

**Solution**

The poor districts provide no observations at 16. Predicting there extends a fitted pattern beyond its observed range. Look for districts with closer staffing levels before relying on it.

### 05. OLS solves a sample optimisation

Its residual identities follow from the fitted model.

OLS chooses coefficients to minimize the sum of squared residuals. At the chosen coefficients, a small change in the intercept cannot lower that loss. The corresponding condition makes the residuals add to zero. A small change in an included slope likewise gives a zero sum of that regressor multiplied by the fitted residuals.

These conditions are called the normal equations, the equations characterizing the least-squares solution. Their name imposes no particular distributional shape on the errors. They hold because of how the coefficients are chosen. They cannot test whether an included regressor was related to an unobserved population error before the fit. The next slide names and explains the zero product-sum property directly.

\(\sum_i e_i=0\)

\(\sum_i X_i e_i=0\) for each included regressor.

### 06. What does the extra coefficient buy us?

Start with any fitted line using staffing alone. Add income while keeping all observations.

The old fit remains possible if the income coefficient equals zero.

Could the smallest residual sum of squares increase?

**Solution**

No. Least squares can keep the old line or find a better in-sample fit. A lower loss alone does not show that income belongs in a causal model.

### 07. Sample orthogonality is mechanical

Could an omitted cause of staffing and learning survive both checks?

Imagine that we left learning needs out of the regression. Could the residuals still pass both checks on the screen? Yes. The fitted residuals add to zero with an intercept, and their products with each included regressor add to zero. We call this second property sample orthogonality.

For example, a residual can be positive at one staffing value and negative at another, with the weighted products balancing exactly. That balance follows from the optimization even if omitted learning needs affected staffing choices. The unobserved population errors need not have the corresponding zero conditional mean. A mechanical feature of a fit cannot verify the assignment assumption required for a causal interpretation.

Residuals with an intercept
\(\sum_i e_i=0\)

Sample orthogonality
\(\sum_i X_i e_i=0\)

The second condition means that the paired products sum to zero. It holds even when a missing factor affects staffing and scores.

### 08. How do three residual conditions arise?

Fit \(\widehat Y_i=a+bX_i+cZ_i\) and call the residual \(e_i\).

Changing \(c\) by \(h\) changes squared loss by \(h^2\sum Z_i^2-2h\sum Z_ie_i\).

If the second sum were positive, which small move would reduce loss?

**Solution**

A small positive move would reduce loss. At a minimum \(\sum Z_ie_i=0\). The same argument for the constant and staffing gives \(\sum e_i=\sum X_ie_i=0\).

### 09. What is hidden in the staffing comparison?

Use a second variable to understand a changed slope.

The previous lesson found a negative association between students per teacher and district test scores. We will now compare that fit with a regression including English-learner share. The question is whether the fitted staffing comparison changes and what that change can establish. This matters whenever a policy variable is chosen rather than assigned by chance.

We will use the same 420 districts throughout the main comparison. Keeping the observations fixed lets us study a change in the model without also changing the sample. Our goal is to explain the coefficient movement with an equation, a diagram and actual data, then decide what additional assumptions a causal interpretation would require.

### 10. Write the longer relationship first

For this derivation, set income aside. The long model uses \(X\) and \(Z\). The short model uses \(X\) alone.

Keep X for staffing and let Z be English-learner share. The longer population equation has an intercept beta zero, a staffing slope beta one and a language-share slope beta two. Its error u contains outcome determinants left outside that specified relationship. Before asking what omitting Z does, state what makes the longer model's coefficient the target.

Suppose the average u is zero at every combination of X and Z. This zero conditional-mean restriction is called exogeneity here: the included regressors provide no information about the remaining average error. If staffing is selected using an omitted learning need, that restriction can fail. We call that an endogeneity problem for the model. The causal interpretation also needs the intervention and assignment argument. The algebra that follows tells us how the shorter regression changes the longer coefficient under its stated conditions.

\(Y_i=\beta_0+\beta_1X_i+\beta_2Z_i+u_i\)

Exogeneity for this mean model: \(E(u_i\mid X_i,Z_i)=0\)

### 11. Separate the predictable part of income

Suppose income \(Z\) is fitted on staffing \(X\) as \(Z=30-0.4X+r\). The remainder \(r\) has zero sample covariance with \(X\).

The score model is \(Y=700-0.5X+2Z+e\). Assume the fitted residual \(e\) is also orthogonal to \(X\).

Substitute for income and collect all terms multiplying staffing.

**Solution**

The short equation is \(Y=760-1.3X+(2r+e)\). The residual in parentheses has no linear sample relation with staffing, so the short slope is \(-1.3\).

### 12. Two relationships determine omitted-variable bias

Here omitted-variable bias means the population slope with the variable left out minus the target slope.

How far would the short slope miss our target, even with the entire population? We call that gap omitted variable bias. Let X be the staffing ratio and Z the English-learner share. In the longer equation, beta one is the staffing slope and beta two the language-share slope. Write a supporting population equation for language share using staffing. This is the auxiliary regression. Call its intercept delta zero, its slope delta one and its remainder v. For this derivation, let that equation describe the mean of Z at each X.

Substitute the supporting equation for Z in the longer score equation. Beta two multiplies every term in that equation. The terms on X now add to beta one plus beta two times delta one. The new error is beta two times v plus the original error u. The average of v at each X is zero. If u has mean zero given X and Z, its mean at each X is also zero. The new error therefore averages to zero at each X.

The short slope includes the longer staffing slope and the extra product. Delta one tells us how language share moves with staffing. Beta two tells us how score moves with language share in the longer model. We need both signs to predict how omitting Z changes the slope.

Try a target slope of two. With no linear link between the two predictors, the short slope stays at two. Now let the omitted predictor rise one for one with the included predictor. If its coefficient is minus one, the short slope falls to one. Reverse that coefficient to plus one. The short slope rises to three.

\(\begin{aligned}E(Z\mid X)&=\delta_0+\delta_1X\\[2pt]v&=Z-E(Z\mid X)\end{aligned}\)

Substitute: \(Y=(\beta_0+\beta_2\delta_0)+(\beta_1+\beta_2\delta_1)X+(\beta_2v+u)\).

Population short slope minus population long slope: \(\beta_2\delta_1\).

### 13. Where does the extra decline come from?

In this example, each income unit predicts two score points. Income falls by 0.4 units per extra pupil per teacher.

Compare districts at the same income.

Suppose ten more students per teacher go with five fewer points in that comparison.

If larger classes also occur in poorer districts, and income predicts higher scores, the unadjusted drop will look even larger.

At fixed income the slope is \(-0.5\).

A rise of 10 in the ratio predicts \(10(-0.5)=-5\) points at fixed income.

The income difference adds \(2(-4)=-8\). The unadjusted change is \(-13\) points.

### 14. Predict the direction before seeing the estimate

The sign depends on both parts of the product.

Suppose a left-out factor raises the outcome and is positively related to X. Both terms in the product are positive, so the short slope is higher than the longer-model slope. If the omitted effect is negative while the association with X is positive, the short slope is lower. You must explain both signs to justify the direction.

In an earnings example, ability may raise wages and be positively related to schooling. A regression of wages on schooling alone can then mix the schooling relationship with ability. This example provides an economic reason for the algebra. It does not establish the size of bias in a particular wage dataset, because ability and its relationships would still need to be studied.

[Practice Q03.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=3&q=03.2)

**Practice:** Write the sign of each link and predict the slope change before fitting the two equations.

### 15. When does leaving income out leave the slope unchanged?

Keep the score coefficient on income equal to 2. Imagine income has the same fitted mean at every staffing level.

Predict the short slope from the product rule.

Now let income vary with staffing but give income a zero coefficient in the long regression.

**Solution**

Either change makes the product zero. A variable can predict the outcome well yet leave this slope unchanged when it has no linear relation with the included regressor.

### 16. Predict omitted-variable bias

Use schooling as \(X\) and ability as the omitted variable. Here \(\gamma\) is the wage slope on ability and \(\delta\) is the ability slope on schooling.

Suppose the true return to schooling is beta. In our wage equation, ability also raises wages. Call its positive coefficient gamma. Now regress ability on schooling. The slope in this second regression is delta, also positive. If we leave ability out of the wage equation, how far does the population slope on schooling move away from beta?

First decide which students tend to have more schooling. Then ask whether their higher ability also raises wages. Use those two signs to predict which way the schooling slope moves when we omit ability.

**Practice:** In a wage model, the causal return to schooling is \(\beta\). Ability raises wages by \(\gamma>0\), and the auxiliary regression of ability on schooling has slope \(\delta>0\). Under the scalar model, what is the omitted-variable bias?

### 17. Predict omitted-variable bias: explanation

The schooling slope also picks up part of the wage advantage associated with ability.

The short-regression slope is \(\beta+\gamma\delta\), so its bias relative to \(\beta\) is positive. Schooling picks up some of the association between ability and wages. This requires the stated linear model and exogeneity of the remaining error.

Bias from omitted ability
\(\gamma\delta>0\)

Short schooling slope
\(\beta+\gamma\delta>\beta\)

This comparison assumes the stated linear model and an exogenous remaining error.

### 18. Check the two requirements for omitted-variable bias

A left-out factor must matter in both relationships.

If Z does not affect Y in the longer model, its omitted-effect coefficient is zero and the product vanishes. If Z is unrelated to X in the relevant auxiliary relationship, its auxiliary slope is zero and the product also vanishes. A variable's absence alone does not prove bias.

Explain these two cases using an economic example. Then explain why a variable related to X but measured after treatment may create a different problem when included. This combines the algebraic condition with the control-selection reasoning. The goal is to choose and defend a comparison, rather than treat every added regressor as an improvement.

If Z does not affect Y in the longer model, its omitted-effect coefficient is zero and the product vanishes.

Explain these two cases using an economic example.

### 19. Check the actual coefficient movement

On the same districts run regress score str, then regress score str el. Which staffing comparison changed?

The short staffing coefficient is -2.280. Adding English-learner share gives -1.101. The short coefficient is therefore more negative. The longer model estimates a negative language-composition coefficient, while the auxiliary regression finds a positive association between the staffing ratio and language composition.

Those two signs imply a negative omitted-variable contribution. They explain the observed direction of movement without requiring a new story after seeing the answer. This is a useful empirical habit: state the hypothesised mechanism and predicted direction first, then compare them with the data. The sign calculation concerns the stated linear models. Whether either slope is a causal staffing effect remains a separate design question.

```text
. quietly regress score str el

. matrix list e(b), format(%10.6f)

e(b)[1,3]
           str          el       _cons
y1   -1.101296   -0.649777  686.032250
```

### 20. Verify the omitted-variable calculation

An exact sample identity can be checked independently.

Read the two numbers used in the product. The longer score regression gives a language-share coefficient of minus 0.650. The supporting regression gives 1.814 as the slope of language share on staffing. Their product is about minus 1.179 score points per student per teacher.

Add that product to the longer staffing slope of about minus 1.10. This recovers the shorter slope of about minus 2.28, with a small difference if you round the inputs. Use the same observations and the same variable definitions in all three fits. Then the equality follows from least squares. Whether the longer model gives a credible policy comparison depends on which common causes it accounts for.

\(b_{1,\mathrm{short}}-b_{1,\mathrm{long}}=b_2\widehat\delta_1\)

```text
. quietly regress el str

. matrix list e(b), format(%10.6f)

e(b)[1,2]
           str       _cons
y1    1.813719  -19.854055
```

### 21. Which regression supplies the second factor?

You have the two staffing coefficients and the long-model coefficient on language share.

Fit language share on staffing. A slope here has units of percentage points per pupil per teacher.

Why would reversing this auxiliary regression spoil the check?

**Solution**

The product must end in score points per pupil per teacher. Reversing the regression changes the units. In general the two simple slopes are not reciprocals.

### 22. Derive the omitted-variable contribution from population moments

Let \(X\) denote staffing and \(Z\) language share. Assume finite second moments and positive staffing variance. A curved conditional mean still has a best linear approximation.

Keep X for staffing and Z for the English learner share. The sample identity used the same districts in three regressions. Now assume the population error averages to zero given both inputs and staffing varies.

Take the covariance of staffing with both sides. The error contributes zero. Divide by the staffing variance. The omitted contribution is the coefficient on Z times the slope of the best straight line predicting Z from X.

Earlier the conditional average itself was a straight line. Here we only need a straight line approximation. The conditional average can curve. To discuss expected bias, we also need to specify how we sample districts.

\(Y=\beta_0+\beta_1X+\beta_2Z+u\), \(E[u\mid X,Z]=0\).

\(\operatorname{Cov}(X,Y)=\beta_1\operatorname{Var}(X)+\beta_2\operatorname{Cov}(X,Z)\).

\(\alpha_1=\beta_1+\beta_2\operatorname{Cov}(X,Z)/\operatorname{Var}(X)\), \(\operatorname{Var}(X)>0\).

### 23. Can the coefficient move if both models are wrong?

Imagine an omitted neighbourhood factor that predicts both staffing and scores after language share is included.

The observed short-minus-long difference still equals the sample product.

What extra claim would let us call the long slope a causal effect?

**Solution**

The comparison would need a defensible adjustment set and a model that correctly compares staffing at fixed controls. The sample identity cannot rule out the neighbourhood route.

### 24. Explain why the estimated slope changed

Adding Z changes the fitted comparison from about +4.56 to +2.20 score points.

Compare the two lines for a move from twenty-two to twenty students per teacher. The short line gives a fitted gain of about 4.56 score points. The longer line gives about 2.20 points when the English-learner share is held fixed. The data are the same. The second calculation holds one more characteristic fixed.

The shorter line mixes staffing differences with differences in language composition. Our calculation accounts for the change in the fitted slope when we add that measured characteristic. Districts can also differ in family resources and learning needs that affect hiring. To read either number as the gain from a hiring policy, we would need a comparison that addresses those other differences. Try saying each fitted comparison in one sentence before opening the Stata output.

**Practice:** Report the two fitted score differences for 22 → 20 students per teacher. Explain why they need not be the same.

**Explanation:** The simple model gives about +4.56 points. The adjusted model gives about +2.20 points while holding English-learner share fixed. The first comparison also reflects observed differences in language composition across districts. The second accounts for those differences within its stated model.

### 25. Holding an observed factor fixed

Multiple regression compares ratios and scores at a fixed value of another variable.

Return to the fitted equation with staffing X and English-learner share Z. The coefficient b two describes the score difference for a one-percentage-point change in language share at fixed staffing. The staffing coefficient b one instead compares staffing values at the same language share.

Select Next step to compare the simple and adjusted lines. The adjusted line fixes language share at its sample average. Both use the same 420 districts. The flatter adjusted slope shows how adding a measured background characteristic changes the fitted comparison.

This is the meaning of adjustment in the equation. We compare similar measured language composition. The next examples ask whether a proposed control is a prior common cause, a later mechanism or a shared consequence. That distinction determines whether adjustment helps answer the chosen causal question.

\(\widehat Y_i=b_0+b_1X_i+b_2Z_i\)

\(b_1\): staffing slope at fixed \(Z\)

The graph fixes language share at its sample average.

### 26. Read the adjusted regression

Read both coefficients with their units and the stated comparison.

The longer fit includes English-learner share, called el in Stata. This variable is measured in percentage points. The staffing coefficient is now minus 1.101296, so the fitted two-student contrast is about 2.20 score points at a fixed language share. The language coefficient describes the fitted score difference for a one-percentage-point language-share difference at fixed staffing.

Both models use the same 420 districts. The coefficient movement therefore reflects a changed comparison rather than a changed sample. Multiple regression describes how one regressor is associated with the outcome after the included others are accounted for in the specified form. It does not guarantee that language share captures all prior learning needs or that the staffing contrast is causal. The omitted-variable derivation explains how this slope movement can arise.

Adjusted staffing slope: \(-1.101296\)

At fixed language share: \((-2)(-1.101296)=2.202592\) points

```text
. quietly regress score str el

. matrix list e(b), format(%10.6f)

e(b)[1,3]
           str          el       _cons
y1   -1.101296   -0.649777  686.032250
```

### 27. Attempt the adjusted policy contrast

Keep the arithmetic and the interpretation together.

Use the adjusted staffing slope to evaluate the same ratio change. The change in X is still minus two. Changing the model has not changed the policy units. Multiplication gives 2.202592 fitted score points while holding the included language-share variable fixed.

Explain why this number differs from the short-model contrast. The short fit also uses staffing differences associated with language composition. The longer fit separates their fitted contributions. A complete answer states both the calculation and the meaning of fixed language share. It does not assume that every relevant district difference has now been observed.

\(\Delta\widehat Y=(-2)(-1.101296)=2.202592\) points

**Practice:** Calculate the adjusted fitted contrast for a ratio reduction from 22 to 20. Explain what is held fixed.

**Explanation:** About +2.20 score points, with English-learner share fixed in the fitted model.

```text
. display %10.6f -2*_b[str]
  2.202592
```

### 28. Choose controls for the research question

State what each variable is meant to address.

Now consider a job-training program. X is training, Y is earnings, C is prior education and U is unmeasured motivation. Follow the backdoor paths from training to earnings. One runs through education, which can affect both program participation and earnings.

Select education. Conditioning on C closes that route. The path through motivation stays open. Adding measured education can improve the comparison while leaving an important difference between participants and others.

Skills learned during the program come later. They can be part of the reason training changes earnings. For a question about the total effect, leave this part of the mechanism in the comparison. Choose controls by tracing the causes and timing for the particular effect you want.

New application: training → earnings.

Prior education may be a common cause. Motivation remains unmeasured.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=28&v=04f661a89d85). Try an available control and trace which routes open or close.

### 29. A confounder and a mediator do different jobs

The timing of a control changes its meaning.

Prior education can influence who enters training. It can also affect earnings later on. In this example, education is a confounder because it is a common cause of training and earnings. Now consider skills acquired during training. If training builds those skills and they raise earnings, skills are a mediator. They carry part of the effect of training to earnings.

If the target is training's total effect, holding newly acquired skills fixed removes part of the effect we wanted to measure. The resulting comparison concerns a different question. An observed variable is therefore not automatically a good control because it predicts earnings well. Ask when it was measured, why it is related to treatment and whether it is itself changed by treatment. The causal mechanism comes before the choice of regressors.

In this graph, X is training, Y is earnings and M is acquired skills. Training has a direct earnings route and a route through skills. Toggle conditioning on skills. The mediated route closes, while the direct route remains. This illustrates why the total-effect question and a skills-held-fixed question differ. Identifying a direct effect additionally requires adequate control of mediator–outcome confounding. Merely including the mediator does not provide that guarantee.

Confounder: a prior common influence

Mediator: part of the effect pathway

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=29&v=04f661a89d85). Try an available control and trace which routes open or close.

### 30. Why a collider can be a bad control

Follow the path from preparation to need. Both arrows point into selection, making it a collider on this path.

Recall our scholarship rule. Either strong preparation or financial need qualifies an applicant. A recipient without strong preparation must therefore have financial need. Conditioning on selection can create an association between the two causes even if they were unrelated in the wider population.

In a regression study, controlling for a similar shared consequence can open an unwanted route between the explanatory variable and the outcome. This is why a longer control list is not automatically more credible. Draw the proposed relationships and explain the selection rule. The word collider names a specific structure, not a general label for any variable you dislike.

The graph makes scholarship selection the common consequence of preparation and financial need. Without selection, the proposed path between those two roots is blocked. Conditioning on scholarship selection opens it. A collider is defined relative to the particular path being traced. It is the meeting point of two arrowheads on that path.

\(\text{Preparation}\rightarrow\text{Selection}\leftarrow\text{Need}\)

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=30&v=04f661a89d85). Try an available control and trace which routes open or close.

### 31. Confounder or mediator?

Decide whether you want the full effect of training, including what workers learn.

Training changes skills, and skills change earnings. The target is training's total effect. Should post-training skill automatically be included as a control?

Locate the variable in time. Ask whether it precedes the policy and helps determine it, or is produced by the policy and carries its consequences.

**Practice:** Training changes skills, and skills change earnings. The target is training's total effect. Should post-training skill automatically be included as a control?

### 32. Confounder or mediator?: explanation

Holding skills fixed removes a route through which training can raise earnings.

No. Skill is a mediator on a causal path from training to earnings. A direct-effect interpretation needs additional assumptions, not merely an added control.

Skill lies on the pathway from training to earnings. Holding it fixed removes a mechanism in the total-effect question.

A direct-effect interpretation requires assumptions about assignment and about common causes of skill and earnings.

### 33. Why adjustment alone cannot guarantee identification

A richer model can still leave an important factor out.

Identification asks whether the available data and assumptions determine the quantity we want. For a causal staffing effect, we must be able to connect observed district comparisons to the outcomes under the specified staffing intervention. A coefficient being precisely computable from a dataset does not by itself make that connection.

For example, holding language share fixed may close a route through measured district composition. An unmeasured learning need could still affect teacher recruitment and scores. If that route remains, several causal effects can be compatible with the same observed association under different background stories. State which routes the controls address and which assumptions rule out the others. Estimation then uses the sample to calculate the quantity the identifying argument has defined.

Identification: do the data and assumptions determine the target?

Estimation: use the sample to calculate it.

### 34. Add income and inspect what changes

Functional form means how the variables enter the equation. A straight line imposes a constant slope.

Adding district income changes the staffing coefficient to -0.069. This is much closer to zero than the short-model estimate. Do not summarise this as proof that staffing never matters. The sample contains observational comparisons, and the interpretation depends on the controls, functional form and remaining error relationships.

Use the result to ask a more informed question: how much independent staffing variation remains among districts with similar observed backgrounds? If that variation is small or systematically chosen, a causal claim may still be difficult. The next lesson will make 'holding other variables fixed' more concrete by removing their fitted contributions from both staffing and scores.

```text
. quietly regress score str el income

. matrix list e(b), format(%10.6f)

e(b)[1,4]
           str          el      income       _cons
y1   -0.068776   -0.488267    1.494517  640.315497
```

### 35. What question does the coefficient on income answer?

Suppose income affects staffing, and staffing in turn affects scores.

Regress scores on both staffing and income.

If income increases, which part of its effect is excluded by fixing staffing?

**Solution**

The pathway through staffing is excluded. Even if the staffing slope has a causal interpretation, the income slope need not measure the total effect of income.

### 36. Keep the estimation sample fixed

Otherwise a coefficient change can have two explanations.

Suppose income is missing for some districts. A longer regression will drop those observations. Comparing its staffing coefficient with a short regression using all districts changes both the variables and the population represented by the sample. We cannot assign the entire movement to controlling for income.

Imagine eight districts, two with missing income. Refit the short model on the six complete cases. Comparing the two short fits isolates the sample change. Now add income on those same six cases. Only this last comparison isolates the change in specification. Missing records can still introduce selection bias. Our main example has complete data for all four hundred and twenty districts.

Compare identical observations

Then investigate why observations are missing

### 37. Separate two changes in one table

Suppose the short slope is \(-2.0\) for 420 districts and \(-1.7\) for 336 districts with income recorded.

Adding income for those 336 gives \(-0.9\).

Decompose the movement from \(-2.0\) to \(-0.9\).

Model | Districts | Slope | Change
--- | --- | --- | ---
Short | 420 | −2.0 | —
Short | 336 | −1.7 | ?
With income | 336 | −0.9 | ?

**Solution**

Model | Districts | Slope | Change
--- | --- | --- | ---
Short | 420 | −2.0 | —
Short | 336 | −1.7 | +0.3
With income | 336 | −0.9 | +0.8

Changing rows accounts for \(+0.3\). Adding income on the same rows accounts for \(+0.8\). Only the second difference is a comparison of specifications at fixed sample.

### 38. Keep the sample fixed

Check who remains in the sample when income enters the regression.

A coefficient changes after adding income, but income is missing for 20% of observations. Why can you not attribute the entire change to controlling for income?

Separate the two changes: adding a regressor changes the comparison, while excluding incomplete records changes which observations contribute.

**Practice:** A coefficient changes after adding income, but income is missing for 20% of observations. Why can you not attribute the entire change to controlling for income?

### 39. Keep the sample fixed: explanation

Complete cases have all required measurements. Selection bias can arise if the remaining districts differ systematically.

The comparison changes both the regressors and the estimation sample. Refit the short and long models on the same complete-case sample to isolate the specification change. Then consider whether missingness itself creates selection bias.

The comparison changes both the regressors and the estimation sample. Refit the short and long models on the same complete-case sample to isolate the specification change. Then consider whether missingness itself creates selection bias.

### 40. Explain an observed omitted-variable contribution

For the second check, regress income on staffing and language share. Use its staffing slope in the product.

Run lab_02.do using schools.csv. Record the staffing slopes in the short model and the model with English-learner share. Multiply the longer-model language coefficient by the auxiliary staffing–language slope. Check that this product equals the staffing-coefficient movement, then explain why that identity does not identify a causal language effect.

Repeat the omitted-variable decomposition for income, retaining language share in every supporting equation. Verify the staffing-coefficient movement on one common sample. Write and run your own commands, then save the code, execution log and an explanation in your own words. The independent practice file is a worked reference.

**Practice:** Repeat the omitted-variable decomposition for income, retaining language share in every supporting equation. Verify the staffing-coefficient movement on one common sample. Keep your commands, log, output and interpretation.

### 41. Explain an observed omitted-variable contribution: explanation

Multiply the two supporting slopes and check the result against the observed change in the staffing slope.

Use the full precision in your software. For the explanation, round to two decimal places. The short slope is about minus two point two eight. The adjusted slope is about minus one point one zero. Subtract the adjusted slope from the short one. The difference is about minus one point one eight. You can check this by multiplying the language coefficient, about minus zero point six five, by the auxiliary slope, about one point eight one.

The identity describes compatible least-squares fits on the same 420 observations. The negative language association and positive staffing–language association make the short staffing slope more negative. Neither component is automatically causal: language share can stand for measured district composition while other background differences remain unobserved. The numerical identity verifies the regression explanation, while the causal interpretation still requires substantive assumptions.

Omitting income changes the staffing slope by -1.032520. The full-model income slope times the income-on-staffing auxiliary slope, controlling for language share, gives the same value on 420 districts.

Original language contribution: \(-1.178512\).

Income contribution, retaining language share: \(-1.032520\).

Check compatible models and the same 420 districts.

### 42. Fit and causal validity are different properties

Explaining more variation need not improve the comparison.

R-squared measures the fraction of sample outcome variation accounted for by the fitted model. Adding a regressor cannot reduce ordinary R-squared on an unchanged sample, because OLS can always assign it a zero coefficient. This is a property of the optimisation, not a guarantee that the extra variable belongs in the causal model.

A mediator or selection variable can improve prediction while changing or damaging the intended causal comparison. Conversely, a design with modest R-squared may identify a useful effect if its variation is credible. Evaluate fit, precision and identification as separate questions. Each is useful, but none replaces the others.

\(R^2=1-\dfrac{\sum_i e_i^2}{\sum_i(Y_i-\overline Y)^2}\)

### 43. A useful control plan fits in a short table

Make the assumptions inspectable.

Start your control plan with one sentence about the policy and outcome. In the table, give each proposed variable a row. Say when it is measured and which path it could affect. A prior common cause can be a useful adjustment. A later mechanism can carry part of the total effect. A shared consequence can open a path when we condition on it.

Add a row for an important cause that you cannot measure. Say what it could do to the comparison and how you might learn more about it. This table gives a reader the reasoning behind your specification before they see the coefficient estimates.

For each proposed control, write a sentence about timing and a sentence about purpose.

This exercise reveals disagreements about the economic model before they become disagreements about software.

### 44. Use the design to decide what data to collect next

A valid instrument shifts the policy, is independent of hidden causes and affects the outcome only through that policy.

If earlier learning difficulties drive teacher recruitment, prior outcome measurements may be useful. If unobserved stable district features are the main concern, repeated observations could help compare changes within a district. If policy assignment remains related to changing unobserved needs, a more credible source of assignment may be required.

These suggestions follow from different explanations of the error term. Do not collect a long list of convenient variables and hope one solves the problem. Start with the mechanism that threatens the comparison, then explain how the new data would help. Later panel-data and instrumental-variable lessons will develop two of these strategies in detail.

If earlier learning difficulties drive teacher recruitment, prior outcome measurements may be useful.

These suggestions follow from different explanations of the error term.

### 45. Write the result as an empirical argument

A coefficient is one part of the explanation.

A useful report starts with the staffing question and identifies a district as the observation. It then compares the short and adjusted slopes, keeping their units explicit. Explain the omitted-variable calculation and the reason each control was included. End with a specific remaining threat and a suitable next step.

Avoid saying that the model 'controls for everything'. Instead state exactly what was measured. Readers can then assess the remaining assumptions. This style of reporting is useful for a policy memo, a thesis application or a replication exercise because it connects the statistical result to the decision the analysis was intended to inform.

A useful report starts with the staffing question and identifies a district as the observation.

Avoid saying that the model 'controls for everything'.

### 46. What evidence would change your control choice?

Take the proposal to control for the share of pupils learning English.

Write one story in which the share predates staffing and another in which hiring attracts new families.

Name a measurement date that helps distinguish the stories.

**Solution**

Use the share recorded before the staffing decision for the first story. A later share could already reflect the policy. Document the timing and draw both paths before deciding.

### 47. From a control set to the information OLS uses

The longer regression changes the comparison by holding the included controls fixed. The omitted-variable calculation explains why a short slope can differ from a longer slope even on the same sample. Neither calculation establishes that all important causes have been observed.

We next study the properties of the estimator. Partialling out will show exactly which sample variation remains after removing the linear information in the controls. We can then ask what assumptions make that remaining comparison informative about the intended coefficient.

From a control set to the information OLS uses

[Practice Q03.5](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=3&q=03.5)

**Practice:** Income is missing for one district in five. Specify the intermediate regression that separates a sample change from a control change.

## Appendix

Further examples, practice and technical derivations for study after class.

### 48. Why can adding a regressor change a slope?

A raw comparison can mix several observed differences.

The simple regression used staffing alone to describe score differences. A longer regression can hold specified characteristics, such as language share, fixed while comparing staffing. These are different observed comparisons, so their slopes need not agree.

We first write that longer relationship and solve the multiple-regression fitting problem. We then derive the omitted-variable expression and check the actual same-sample coefficient movement. The algebra explains how a slope can change. The causal claim still depends on whether the longer comparison addresses the important common causes.

A short and a longer regression describe different conditional comparisons.

Derive the difference before interpreting observed coefficient movement.

### 49. Recall the difference between an error and a residual

A property of a fitted line is not a test of the design.

An error is the part of the population outcome outside the included relationship. A residual is observed outcome minus fitted outcome after we estimate the model. OLS with an intercept makes the sample residuals sum to zero. That calculation can hold even when staffing is related to an important omitted factor.

For example, districts might recruit teachers because their students need extra help. The resulting staffing measure can be related to learning needs inside the error. Before looking at any new output, explain why a zero average residual would not rule out this possibility. We need an argument about the population relationship, not only a check that the software solved the least-squares problem.

\(e_i=Y_i-\widehat Y_i\)

\(\sum_i e_i=0\) with an OLS intercept

### 50. Interpret a control coefficient cautiously

The variable may be useful without having a causal interpretation.

The coefficient on English-learner share is an adjusted district association. It is measured in score points per percentage-point change in the share, holding the listed regressors fixed. It is not the effect on an individual student of learning English or changing language status.

The staffing study may include this variable to address a possible source of confounding, without trying to identify the causal effect of language composition itself. Not every coefficient in a causal model has the same research status. In a report, identify the policy coefficient of interest and explain the role of supporting controls. This makes the interpretation more useful than presenting a list of significant variables with no target question.

The coefficient on English-learner share is an adjusted district association.

The staffing study may include this variable to address a possible source of confounding, without trying to identify the causal effect of language composition itself.

### 51. DAG practice: preserve the intended effect

Follow the direct route from training to earnings and the route through skills separately.

Training can affect earnings directly and through acquired skills. The target is the total effect of training. Use the diagram to explain what conditioning on acquired skills removes. Does the graph alone guarantee that an adjusted regression identifies a direct effect?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=51&v=04f661a89d85). Try an available control and trace which routes open or close.

**Practice:** Training can affect earnings directly and through acquired skills. The target is the total effect of training. Use the diagram to explain what conditioning on acquired skills removes. Does the graph alone guarantee that an adjusted regression identifies a direct effect?

### 52. DAG practice: preserve the intended effect: explanation

Controlling for skills blocks one way training can affect earnings.

Conditioning on skills closes the route \(X\rightarrow M\rightarrow Y\), removing a mechanism included in the total-effect question. The direct route \(X\rightarrow Y\) remains in the diagram. A skills-held-fixed comparison therefore concerns a different target.

A direct-effect estimate also needs suitable assumptions about treatment assignment, mediator–outcome confounding, intervention meaning, support and the fitted model. Adding a post-training mediator is not, by itself, evidence that these conditions hold. Start with the intended effect, then justify the control choice.

Conditioning on skills closes the route \(X\rightarrow M\rightarrow Y\), removing a mechanism included in the total-effect question. The direct route \(X\rightarrow Y\) remains in the diagram. A skills-held-fixed comparison therefore concerns a different target. A direct-effect estimate also needs suitable assumptions about treatment assignment, mediator–outcome confounding, intervention meaning, support and the fitted model. Adding a post-training mediator is not, by itself, evidence that these conditions hold. Start with the intended effect, then justify the control choice.

## Worked example · Which way does the slope move?

In a constructed district model, higher income predicts higher scores at a fixed class size. Richer districts also have smaller classes.

Does omitting income make the class size slope more positive or more negative?

Income predicts both class size and test scores. Leaving income out gives smaller classes some of the credit for the advantage of richer districts.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&slide=9&v=04f661a89d85&study=d4982f7d7137#example)
