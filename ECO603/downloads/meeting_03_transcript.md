# 03. Multiple regression: estimation and omitted variables

Explain why an estimate changes when the controls change.

## Full class

### 01. What does holding other things fixed mean?

> **Week 2**  Our first line let income and language share vary with staffing. Now hold both fixed.  
> **Next**  Which two scores isolate a change in staffing alone?  

If staffing changes, how do we keep the rest of a district’s profile fixed?

Last week a line used staffing alone. Imagine two districts with the same income and the same share of English learners. One has twenty students per teacher and the other has twenty one. Multiple regression lets us ask what score difference our model predicts for that comparison. Keep income and language share fixed in the prediction. Change only staffing. The score difference is the adjusted staffing slope. We can calculate that difference even if no two districts match exactly. If the data contain few comparable districts, we rely heavily on the model.

Compare 20 with 21 students per teacher. Use the same income and percentage of English learners in both predictions.

Multiple regression uses several predictors. The adjusted slope compares fitted scores when only staffing rises by one.

Now let income change too. What does the new difference include?

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=1&v=6308a1f2e409).

**Practice:** Would a difference in fitted scores prove that hiring changed scores?

**Explanation:** No. Measured controls may leave other common causes unaccounted for. A comparison far from observed districts also relies on the model’s shape.

### 02. Which two predictions answer the question?

> **Previous**  Multiple regression lets us hold measured district characteristics fixed.  
> **Next**  When can the model distinguish a staffing slope from the other slopes?  

Suppose the predicted score is 670 at 20 students per teacher when 12% are learning English. Keep income fixed throughout.

Imagine a district with twenty students per teacher. Twelve percent of the pupils are learning English. The model predicts a score of six hundred seventy. At the same income and language share, one more student per teacher takes the prediction down to six hundred sixty nine. Now suppose the share also rises to fourteen percent. That is a rise of two percentage points. The predicted score falls another point. Which two predictions should we compare if we want to isolate the staffing difference?

At the same 12%, moving to 21 gives 669. Only the ratio changes. The fitted difference is one point down.

At 21 and 14%, the prediction is 668. Moving from 12% to 14% adds two percentage points to the share.

**Practice:** A colleague reports a drop of 2 points per extra student per teacher. Which comparison did they use? Which should they use?

**Explanation:** They compared 668 with 670, changing two things. Compare 669 with 670 to hold language share fixed. These predictions are illustrative.

### 03. The full model sets the target coefficient

> **Previous**  The comparison at the same language share changes just one input.  
> **Next**  What changes if income rises along with the staffing ratio?  

Why did we use the drop from 670 to 669? Let \(Y\) be score, \(X\) students per teacher, \(Z\) the English learner percentage and \(W\) income.

Last week we compared points on a line. Today the same staffing ratio can go with different predicted scores. Which prediction should we use?

Keep the staffing term and add a term for language share and another for income. The subscripts on beta tell us which input each slope belongs to.

Suppose the error averages zero for districts with the same three inputs. Then the equation before the error gives their mean score.

Compare twenty one students per teacher with twenty. Hold income and language share fixed and subtract the two means. The intercept and both control terms cancel. Only the staffing slope remains. In our opening example the fitted difference was minus one point.

Can the data separate these slopes? If income alone reproduced staffing exactly along a line, we could trade one coefficient against the other without changing any prediction. This is perfect multicollinearity.

Keep last week’s line and add two inputs. \(Y_i=\beta_0+\beta_1X_i+\beta_2Z_i+\beta_3W_i+u_i\)

If \(E[u\mid X,Z,W]=0\), the part before the error gives the average score at each combination of inputs.

Compare 21 with 20 at the same \(Z,W\). The other terms cancel. The mean difference is \(\beta_1(21-20)=\beta_1\).

To estimate a separate slope, staffing must vary beyond what the other columns reproduce exactly. An exact linear dependence is perfect multicollinearity.

**Practice:** What would happen if staffing entered twice, once in its original units and once doubled?

**Explanation:** The two columns always move together. We can estimate their combined contribution but cannot separate the two slopes.

### 04. What does a fixed comparison hold constant?

> **Previous**  Staffing must vary beyond what the other regressors explain exactly.  
> **Next**  Which staffing comparisons extend beyond the data for low-income districts?  

Try an example with just two predictors. \(X\) is students per teacher and \(W\) is income in thousands of dollars. The fitted score is \(700-0.5X+2W\).

Move from \((X,W)=(18,20)\) to \((20,20)\).

Now start again at \((18,20)\) and move to \((20,23)\). Why does the fitted change switch signs?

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

### 05. Can the file support that comparison?

> **Previous**  A simultaneous change in income can reverse the fitted score difference.  
> **Next**  How does least squares fit a model with several predictors?  

In a different sample, ratios range from 22 to 26 in low-income districts and from 14 to 18 in high-income districts.

A school board asks about reducing the ratio from 24 to 16 in a low-income district.

Which part of the proposed comparison comes from the fitted equation alone?

**Solution**

There are no low-income districts at 16 in the data. A prediction at 16 for this group extends the fitted pattern beyond its observed range.

### 06. OLS solves a sample optimization

> **Previous**  A ratio seen only in wealthy districts requires extrapolation for poorer ones.  
> **Next**  Can adding income make the best fit worse on the same districts?  

Week 2 gave us a shift and a tilt. With staffing \(X\) and language share \(Z\), there are now two ways to tilt the fit. Let \(e_i\) be the observed score minus its fitted value.

Why does adding one predictor give us one more check on the fit? Recall how we chose the least squares line.

A shift moves every prediction by the same amount. If the residuals added to a positive number, a small upward shift would improve the fit. At the minimum the residuals balance.

Now tilt just the staffing term. A change in its slope moves predictions more in districts with a larger staffing ratio. That is why we multiply each residual by the ratio before adding. Those products must also balance.

The language term gives us a third check. Multiply by language share and add. These three checks are the normal equations. They describe the calculation we performed. Could all three hold even if an important cause of test scores were missing?

Shift all predictions together. With an intercept, \(\sum_i e_i=0\).

Change the staffing slope. A one-unit increase in this slope raises each prediction by \(X_i\). At the minimum, \(\sum_i X_i e_i=0\).

Change the language slope instead. The same reasoning gives \(\sum_i Z_i e_i=0\). These are the normal equations for this fit.

**Practice:** If we add district income, what extra sum must be zero at the new fit?

**Explanation:** For income \(W_i\), the new residuals must satisfy \(\sum_i W_i e_i=0\). Recalculate all residuals after adding income.

### 07. What does the extra coefficient buy us?

> **Previous**  The products of residuals with each included predictor sum to zero.  
> **Next**  Would residual checks reveal an omitted learning need?  

Start with any fitted line using staffing alone. Add income while keeping all observations.

The old fit remains possible if the income coefficient equals zero.

Could the smallest residual sum of squares increase?

**Solution**

No. Least squares can keep the old line or find a better in-sample fit. A lower loss alone does not show that income belongs in a causal model.

### 08. Sample orthogonality is mechanical

> **Previous**  The old fit is still available if the new coefficient is zero.  
> **Next**  Why must each predictor pass its own residual check?  

All three sums can be zero even if districts hire because students are struggling. Why can the fitted residuals pass these checks while the population errors still depend on staffing?

Imagine that we left learning needs out of the regression. Could the residuals still pass both checks on the screen? Yes. The fitted residuals add to zero with an intercept, and their products with each included regressor add to zero. We call this second property sample orthogonality.

For example, a residual can be positive at one staffing value and negative at another, with the weighted products balancing exactly. That balance follows from the optimization even if omitted learning needs affected staffing choices. The unobserved population errors need not have the corresponding zero conditional mean. A mechanical feature of a fit cannot verify the assignment assumption required for a causal interpretation.

Residuals with an intercept
\(\sum_i e_i=0\)

Sample orthogonality
\(\sum_i X_i e_i=0\)

The second condition means that the paired products sum to zero. It holds even when a missing factor affects staffing and scores.

### 09. How do three residual conditions arise?

> **Previous**  The residual checks can hold even when a common cause is missing.  
> **Next**  Why use the same districts when adding language share to the model?  

Let \(X\) be staffing and \(Z\) the share of English learners. Fit \(\widehat Y_i=a+bX_i+cZ_i\) and call the residual \(e_i\).

A change \(h\) in \(c\) makes each gap \(e_i-hZ_i\). Square each new gap and subtract the old square. Total loss changes by \(h^2\sum Z_i^2-2h\sum Z_ie_i\).

If the second sum were positive, which small move would reduce loss?

**Solution**

A small positive move would reduce loss. At a minimum \(\sum Z_ie_i=0\). The same argument for the constant and staffing gives \(\sum e_i=\sum X_ie_i=0\).

### 10. What is hidden in the staffing comparison?

> **Previous**  An imbalance in the products would let a small slope change improve the fit.  
> **Next**  Which staffing slope do we want to recover when we leave language share out?  

Return to all 420 districts. The slider connects the staffing slope alone to the slope with language share held fixed. Only the endpoints are fitted models.

The previous lesson found a negative association between students per teacher and district test scores. We will now compare that fit with a regression including English-learner share. The question is whether the fitted staffing comparison changes and what that change can establish. This matters whenever a policy variable is chosen rather than assigned by chance.

We will use the same 420 districts throughout the main comparison. Keeping the observations fixed lets us study a change in the model without also changing the sample. Our goal is to explain the coefficient movement with an equation, a diagram and actual data, then decide what additional assumptions a causal interpretation would require.

**Practice:** Move from one end to the other. What stays fixed? Does the middle give a third regression?

**Explanation:** Both ends use the same 420 districts. The middle illustrates movement between estimates. Only the two endpoints are fitted.

### 11. Write the longer relationship first

> **Previous**  Using the same districts isolates the change in the fitted comparison.  
> **Next**  How might income differences enter the slope on staffing alone?  

The slider showed two fitted slopes on the same districts. To explain their difference, keep staffing \(X\) in both models. Add English learner percentage \(Z\) only in the long model. Set income aside.

Keep X for staffing and let Z be English-learner share. The longer population equation has an intercept beta zero, a staffing slope beta one and a language-share slope beta two. Its error u contains outcome determinants left outside that specified relationship. Before asking what omitting Z does, state what makes the longer model's coefficient the target.

Suppose the average u is zero at every combination of X and Z. This zero conditional-mean restriction is called exogeneity here: the included regressors provide no information about the remaining average error. If staffing is selected using an omitted learning need, that restriction can fail. We call that an endogeneity problem for the model. The causal interpretation also needs the intervention and assignment argument. The algebra that follows tells us how the shorter regression changes the longer coefficient under its stated conditions.

\(Y_i=\beta_0+\beta_1X_i+\beta_2Z_i+u_i\)

Assume \(E[u\mid X,Z]=0\). Then \(\beta_1\) compares average scores at the same language share. The short model compares districts that may also differ in language share.

### 12. Separate the predictable part of income

> **Previous**  The longer model compares staffing at a fixed share of English learners.  
> **Next**  How can a link between staffing and language needs change the staffing slope?  

First try the substitution with income \(W\) and staffing \(X\). Fit \(W=30-0.4X+r\). The residual \(r\) has zero sample covariance with \(X\).

Use the fitted score model \(Y=700-0.5X+2W+e\). Its residual \(e\) also has zero sample covariance with \(X\).

One extra student per teacher goes with 0.4 fewer income units. At 2 points per income unit, how much does that add to the slope?

Substitute for income and collect all terms multiplying staffing.

**Solution**

The short equation is \(Y=760-1.3X+(2r+e)\). The residual in parentheses has no linear sample relation with staffing, so the short slope is \(-1.3\).

### 13. Which variable goes on the left?

> **Previous**  The short slope picks up the part of income that varies with staffing.  
> **Next**  Which two links tell us how far the short slope misses its target?  

How can a link between staffing and language needs change the staffing slope?

Suppose one more student per teacher tends to go with two more percentage points of language needs. Each extra percentage point predicts half a score point less, holding staffing fixed. Multiply the two changes. The shorter regression picks up an extra loss of one point per student. Notice which units cancel. That tells us which variable to put on the left in the supporting regression.

One more student per teacher predicts a 2 percentage point increase in the share of English learners.

At fixed staffing, a 1 percentage point increase in that share predicts a 0.5 point drop in the score.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=13&v=6308a1f2e409).

**Practice:** Which supporting regression produces the slope we need?

**Explanation:** Predict the share using staffing. Multiplying \(2\) by \(-0.5\) gives \(-1\) score point per additional student per teacher. The percentage point units cancel.

### 14. Two relationships determine omitted-variable bias

> **Previous**  Multiplying the two slopes gives the part of the short slope associated with omitting the share.  
> **Next**  How much of the predicted score decline comes from lower income?  

Let \(X\) be staffing and \(Z\) the English learner percentage. First assume the mean of \(Z\) follows a straight line in \(X\). How far does the staffing slope move if we leave \(Z\) out?

How far would the short slope miss our target, even with the entire population? We call that gap omitted variable bias. Let X be the staffing ratio and Z the English-learner share. In the longer equation, beta one is the staffing slope and beta two the language-share slope. Write a supporting population equation for language share using staffing. This is the auxiliary regression. Call its intercept delta zero, its slope delta one and its remainder v. For this derivation, let that equation describe the mean of Z at each X.

Substitute the supporting equation for Z in the longer score equation. Beta two multiplies every term in that equation. The terms on X now add to beta one plus beta two times delta one. The new error is beta two times v plus the original error u. The average of v at each X is zero. If u has mean zero given X and Z, its mean at each X is also zero. The new error therefore averages to zero at each X.

The short slope includes the longer staffing slope and the extra product. Delta one tells us how language share moves with staffing. Beta two tells us how score moves with language share in the longer model. We need both signs to predict how omitting Z changes the slope.

Try a target slope of two. With no linear link between the two predictors, the short slope stays at two. Now let the omitted predictor rise one for one with the included predictor. If its coefficient is minus one, the short slope falls to one. Reverse that coefficient to plus one. The short slope rises to three.

\(\begin{aligned}E(Z\mid X)&=\delta_0+\delta_1X\\[2pt]v&=Z-E(Z\mid X)\end{aligned}\) The slope \(\delta_1\) measures how language share moves with staffing. The remainder \(v\) is the part left over.

Replace \(Z\) by \(\delta_0+\delta_1X+v\) and group the terms in \(X\). \(Y=(\beta_0+\beta_2\delta_0)+(\beta_1+\beta_2\delta_1)X+(\beta_2v+u)\).

Omitted-variable bias is the population short slope minus the long slope. Here it is \(\beta_2\delta_1\), the score difference per unit of language share times the change in share per unit of staffing.

### 15. Where does the extra decline come from?

> **Previous**  The omitted contribution is the product of two slopes.  
> **Next**  How can we predict the direction of bias before fitting either model?  

In this example, each income unit predicts two score points. Income falls by 0.4 units per extra pupil per teacher.

Compare districts at the same income.

Suppose ten more students per teacher go with five fewer points in that comparison.

If larger classes also occur in poorer districts, and income predicts higher scores, the unadjusted drop will look even larger.

At fixed income the slope is \(-0.5\).

A rise of 10 in the ratio predicts \(10(-0.5)=-5\) points at fixed income.

The income difference adds \(2(-4)=-8\). The unadjusted change is \(-13\) points.

### 16. Predict the direction before seeing the estimate

> **Previous**  In this example lower income adds eight points to the predicted drop.  
> **Next**  When could we leave income out without changing the staffing slope?  

The graph compares staffing slopes with and without language share. Apply the same sign rule to schooling and ability in a wage model.

Suppose a left-out factor raises the outcome and is positively related to X. Both terms in the product are positive, so the short slope is higher than the longer-model slope. If the omitted effect is negative while the association with X is positive, the short slope is lower. You must explain both signs to justify the direction.

In an earnings example, ability may raise wages and be positively related to schooling. A regression of wages on schooling alone can then mix the schooling relationship with ability. This example provides an economic reason for the algebra. It does not establish the size of bias in a particular wage dataset, because ability and its relationships would still need to be studied.

[Practice Q03.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=3&q=03.2)

**Practice:** Suppose ability raises wages and is positively associated with schooling. Which way would leaving ability out move the schooling slope? Apply the same rule to the district comparison.

**Explanation:** Ability raises the short schooling slope under the stated assumptions. In the district example a positive share slope times a negative score slope lowers the short staffing slope.

### 17. When does leaving income out leave the slope unchanged?

> **Previous**  The signs of both slopes determine whether the short slope rises or falls.  
> **Next**  How could ability change the measured return to schooling?  

Keep the score coefficient on income equal to 2. Imagine income has the same fitted mean at every staffing level.

Predict the short slope from the product rule.

Now let income vary with staffing but give income a zero coefficient in the long regression.

**Solution**

Either change makes the product zero. A variable can predict the outcome well yet leave this slope unchanged when it has no linear relation with the included regressor.

### 18. Predict omitted-variable bias

> **Previous**  A zero slope in either part of the product removes the contribution.  
> **Next**  What does the schooling slope include when ability is left out?  

Use schooling as \(X\) and ability as the omitted variable. Here \(\gamma\) is the wage slope on ability and \(\delta\) is the ability slope on schooling.

Suppose the true return to schooling is beta. In our wage equation, ability also raises wages. Call its positive coefficient gamma. Now regress ability on schooling. The slope in this second regression is delta, also positive. If we leave ability out of the wage equation, how far does the population slope on schooling move away from beta?

First decide which students tend to have more schooling. Then ask whether their higher ability also raises wages. Use those two signs to predict which way the schooling slope moves when we omit ability.

**Practice:** In the linear wage model, assume the remaining error averages zero at fixed schooling and ability. Let \(\beta\) be the causal return to schooling. If \(\gamma>0\) and \(\delta>0\), how far does the short slope lie from \(\beta\)?

### 19. Predict omitted-variable bias: explanation

> **Previous**  The example links ability to both years of schooling and wages.  
> **Next**  Does every missing predictor create bias in the slope we care about?  

The schooling slope also picks up part of the wage advantage associated with ability.

The short-regression slope is \(\beta+\gamma\delta\), so its bias relative to \(\beta\) is positive. Schooling picks up some of the association between ability and wages. This requires the stated linear model and exogeneity of the remaining error.

Bias from omitted ability
\(\gamma\delta>0\)

Short schooling slope
\(\beta+\gamma\delta>\beta\)

This comparison assumes the stated linear model and an exogenous remaining error.

### 20. Check the two requirements for omitted-variable bias

> **Previous**  Both links are positive here, so the short slope exceeds the stated return.  
> **Next**  How much does the staffing slope move in the district data?  

A left-out factor must matter in both relationships.

If Z does not affect Y in the longer model, its omitted-effect coefficient is zero and the product vanishes. If Z is unrelated to X in the relevant auxiliary relationship, its auxiliary slope is zero and the product also vanishes. A variable's absence alone does not prove bias.

Explain these two cases using an economic example. Then explain why a variable related to X but measured after treatment may create a different problem when included. This combines the algebraic condition with the control-selection reasoning. The goal is to choose and defend a comparison, rather than treat every added regressor as an improvement.

If the omitted variable has a zero coefficient in the longer outcome model, its contribution vanishes.

The contribution also vanishes if the omitted variable has a zero slope on the included predictor in the supporting regression. Give an example of each case.

**Practice:** Give a district example of each zero link.

**Explanation:** Income could predict scores but have no linear association with staffing. Or income could predict staffing but add nothing to the score model once staffing is included.

### 21. Check the actual coefficient movement

> **Previous**  The omitted variable must matter in both relationships for the slope to move.  
> **Next**  Can we reproduce that movement using two other regression slopes?  

Compare str with the earlier −2.279808. The el column gives the score slope on language share. A supporting regression, also called an auxiliary regression, will give the other factor.

The short staffing coefficient is -2.280. Adding English-learner share gives -1.101. The short coefficient is therefore more negative. The longer model estimates a negative language-composition coefficient, while the auxiliary regression finds a positive association between the staffing ratio and language composition.

Those two signs imply a negative omitted-variable contribution. They explain the observed direction of movement without requiring a new story after seeing the answer. This is a useful empirical habit: state the hypothesized mechanism and predicted direction first, then compare them with the data. The sign calculation concerns the stated linear models. Whether either slope is a causal staffing effect remains a separate design question.

```text
. quietly regress score str el

. matrix list e(b), format(%10.6f)

e(b)[1,3]
           str          el       _cons
y1   -1.101296   -0.649777  686.032250
```

### 22. Verify the omitted-variable calculation

> **Previous**  Adding language share moves the staffing slope from about −2.28 to −1.10.  
> **Next**  Why regress language share on staffing in that calculation?  

Can we explain the entire change in the estimated staffing slope? Multiply the language coefficient by the change in language share per extra student per teacher.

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

### 23. Which regression supplies the second factor?

> **Previous**  The product recovers the short slope minus the adjusted slope on the same rows.  
> **Next**  What if average language share follows a curve as staffing changes?  

You have the two staffing coefficients and the long-model coefficient on language share.

Fit language share on staffing. A slope here has units of percentage points per pupil per teacher.

Why would reversing this auxiliary regression spoil the check?

**Solution**

The product must end in score points per pupil per teacher. Reversing the regression changes the units. In general the two simple slopes are not reciprocals.

### 24. Derive the omitted-variable contribution from population moments

> **Previous**  The needed slope is in percentage points per extra student per teacher.  
> **Next**  Could both regressions miss the same important district characteristic?  

A population moment is an average of a function of the variables. Here we use squared deviations and products of deviations. Let \(X\) be staffing, \(Z\) language share and \(\alpha_1\) the population slope on staffing alone. Assume finite averages of the squared variables and positive staffing variance.

Keep X for staffing and Z for the English learner share. The sample identity used the same districts in three regressions. Now assume the population error averages to zero given both inputs and staffing varies.

Take the covariance of staffing with both sides. The error contributes zero. Divide by the staffing variance. The omitted contribution is the coefficient on Z times the slope of the best straight line predicting Z from X.

Earlier the conditional average itself was a straight line. Here we only need a straight line approximation. The conditional average can curve. To discuss expected bias, we also need to specify how we sample districts.

\(Y=\beta_0+\beta_1X+\beta_2Z+u\), \(E[u\mid X,Z]=0\).

Take covariance with \(X\). The constant contributes zero. The conditional mean assumption makes the error contribution zero. \(\operatorname{Cov}(X,Y)=\beta_1\operatorname{Var}(X)+\beta_2\operatorname{Cov}(X,Z)\).

\(\alpha_1=\beta_1+\beta_2\operatorname{Cov}(X,Z)/\operatorname{Var}(X)\), \(\operatorname{Var}(X)>0\). The ratio of covariance to variance is the best linear slope for predicting \(Z\) from \(X\), even if the actual group means follow a curve.

**Practice:** Does the identity require average language share to be exactly linear in staffing?

**Explanation:** No. With finite second moments and positive staffing variance, the covariance ratio gives the best linear slope even when the group means curve.

### 25. Can the coefficient move if both models are wrong?

> **Previous**  The slope of the best straight line still enters the population calculation.  
> **Next**  How does adjustment change the fitted gain from moving from 22 to 20?  

Imagine an omitted neighborhood factor that predicts both staffing and scores after language share is included.

The observed short-minus-long difference still equals the sample product.

What extra claim would let us call the long slope a causal effect?

**Solution**

The comparison would need a defensible adjustment set and a model that correctly compares staffing at fixed controls. The sample identity cannot rule out the neighborhood route.

### 26. Explain why the estimated slope changed

> **Previous**  The sample identity can hold even if both models omit a common cause.  
> **Next**  Which language share does the graph hold fixed for the adjusted line?  

Apply each staffing slope to the same move from 22 to 20. Which comparison holds the English learner percentage fixed?

Compare the two lines for a move from twenty-two to twenty students per teacher. The short line gives a fitted gain of about 4.56 score points. The longer line gives about 2.20 points when the English-learner share is held fixed. The data are the same. The second calculation holds one more characteristic fixed.

The shorter line mixes staffing differences with differences in language composition. Our calculation accounts for the change in the fitted slope when we add that measured characteristic. Districts can also differ in family resources and learning needs that affect hiring. To read either number as the gain from a hiring policy, we would need a comparison that addresses those other differences. Try saying each fitted comparison in one sentence before opening the Stata output.

**Practice:** Report the two fitted score differences for 22 → 20 students per teacher. Explain why they need not be the same.

**Explanation:** The simple model gives about +4.56 points. The adjusted model gives about +2.20 points while holding English-learner share fixed. The first comparison also reflects observed differences in language composition across districts. The second accounts for those differences within its stated model.

### 27. Holding an observed factor fixed

> **Previous**  At a fixed language share the fitted gain falls from 4.56 to 2.20 points.  
> **Next**  What does each coefficient in the adjusted Stata table measure?  

Multiple regression compares ratios and scores at a fixed value of another variable.

Return to the fitted equation with staffing X and English-learner share Z. The coefficient b two describes the score difference for a one-percentage-point change in language share at fixed staffing. The staffing coefficient b one instead compares staffing values at the same language share.

Select Next step to compare the simple and adjusted lines. The adjusted line fixes language share at its sample average. Both use the same 420 districts. The flatter adjusted slope shows how adding a measured background characteristic changes the fitted comparison.

This is the meaning of adjustment in the equation. We compare similar measured language composition. The next examples ask whether a proposed control is a prior common cause, a later mechanism or a shared consequence. That distinction determines whether adjustment helps answer the chosen causal question.

\(\widehat Y_i=b_0+b_1X_i+b_2Z_i\)

\(b_1\): staffing slope at fixed \(Z\)

The graph fixes language share at its sample average.

### 28. Read the adjusted regression

> **Previous**  The adjusted line compares districts at the sample mean language share.  
> **Next**  How do we use the adjusted slope for a two-student reduction?  

Keep the percentage of English learners fixed. How many points apart are the predictions at 22 and 20 students per teacher?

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

### 29. Attempt the adjusted policy contrast

> **Previous**  Each slope holds the other regressor fixed and uses its own units.  
> **Next**  Which differences between training participants can education address?  

Keep the arithmetic and the interpretation together.

Use the adjusted staffing slope to evaluate the same ratio change. The change in X is still minus two. Changing the model has not changed the policy units. Multiplication gives 2.202592 fitted score points while holding the included language-share variable fixed.

Explain why this number differs from the short-model contrast. The short fit also uses staffing differences associated with language composition. The longer fit separates their fitted contributions. A complete answer states both the calculation and the meaning of fixed language share. It does not assume that every relevant district difference has now been observed.

\(\Delta\widehat Y=(-2)(-1.101296)=2.202592\) points

**Practice:** Use the displayed comparison for a reduction from 22 to 20. Which variable is held fixed? Why could the fitted gain still differ from a hiring effect?

**Explanation:** The 2.20-point fitted gain holds English learner share fixed. Unmeasured learning needs could still influence both hiring and scores.

```text
. display %10.6f -2*_b[str]
  2.202592
```

### 30. Choose controls for the research question

> **Previous**  We multiply the staffing slope by −2 while holding language share fixed.  
> **Next**  How do skills learned in training differ from prior education?  

A control is a variable we hold fixed. Compare workers with the same prior education. Could motivation still influence both participation and later earnings?

Now consider a job-training program. X is training, Y is earnings, C is prior education and U is unmeasured motivation. Follow the backdoor paths from training to earnings. One runs through education, which can affect both program participation and earnings.

Select education. Conditioning on C closes that route. The path through motivation stays open. Adding measured education can improve the comparison while leaving an important difference between participants and others.

Skills learned during the program come later. They can be part of the reason training changes earnings. For a question about the total effect, leave this part of the mechanism in the comparison. Choose controls by tracing the causes and timing for the particular effect you want.

New application: training → earnings.

Prior education may be a common cause. Motivation remains unmeasured.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=30&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 31. A confounder and a mediator do different jobs

> **Previous**  Controlling for education leaves the path through unmeasured motivation open.  
> **Next**  How could a control create a link that was absent before selection?  

The timing of a control changes its meaning.

Prior education can influence who enters training. It can also affect earnings later on. In this example, education is a confounder because it is a common cause of training and earnings. Now consider skills acquired during training. If training builds those skills and they raise earnings, skills are a mediator. They carry part of the effect of training to earnings.

If the target is training's total effect, holding newly acquired skills fixed removes part of the effect we wanted to measure. The resulting comparison concerns a different question. An observed variable is therefore not automatically a good control because it predicts earnings well. Ask when it was measured, why it is related to treatment and whether it is itself changed by treatment. The causal mechanism comes before the choice of regressors.

In this graph, X is training, Y is earnings and M is acquired skills. Training has a direct earnings route and a route through skills. Toggle conditioning on skills. The mediated route closes, while the direct route remains. This illustrates why the total-effect question and a skills-held-fixed question differ. Identifying a direct effect additionally requires adequate control of mediator–outcome confounding. Merely including the mediator does not provide that guarantee.

Confounder: a prior common influence

Mediator: part of the effect pathway

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=31&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 32. Why a collider can be a bad control

> **Previous**  New skills can carry part of the effect of training on earnings.  
> **Next**  Should we adjust for new skills if we want the total effect of training?  

A scholarship can go to a well-prepared student or a student with high financial need. Both arrows enter selection. Could restricting the sample to recipients connect the two?

Recall our scholarship rule. Either strong preparation or financial need qualifies an applicant. A recipient without strong preparation must therefore have financial need. Conditioning on selection can create an association between the two causes even if they were unrelated in the wider population.

In a regression study, controlling for a similar shared consequence can open an unwanted route between the explanatory variable and the outcome. This is why a longer control list is not automatically more credible. Draw the proposed relationships and explain the selection rule. The word collider names a specific structure, not a general label for any variable you dislike.

The graph makes scholarship selection the common consequence of preparation and financial need. Without selection, the proposed path between those two roots is blocked. Conditioning on scholarship selection opens it. A collider is defined relative to the particular path being traced. It is the meeting point of two arrowheads on that path.

\(\text{Preparation}\rightarrow\text{Selection}\leftarrow\text{Need}\)

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=32&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 33. Confounder or mediator?

> **Previous**  Selecting scholarship recipients can connect preparation and need.  
> **Next**  What changes when we compare workers at the same skill level after training?  

Decide whether you want the full effect of training, including what workers learn.

Training changes skills, and skills change earnings. The target is training's total effect. Should post-training skill automatically be included as a control?

Locate the variable in time. Ask whether it precedes the policy and helps determine it, or is produced by the policy and carries its consequences.

**Practice:** Training changes skills, and skills change earnings. The target is training's total effect. Should post-training skill automatically be included as a control?

### 34. Confounder or mediator?: explanation

> **Previous**  The question asks about the full effect, including what workers learn.  
> **Next**  Why might a precisely calculated slope still miss the hiring effect?  

Holding skills fixed removes a route through which training can raise earnings.

No. Skill is a mediator on a causal path from training to earnings. A direct-effect interpretation needs additional assumptions, not merely an added control.

Skill lies on the pathway from training to earnings. Holding it fixed removes a mechanism in the total-effect question.

A direct-effect interpretation requires assumptions about assignment and about common causes of skill and earnings.

### 35. Why adjustment alone cannot guarantee identification

> **Previous**  Holding new skills fixed removes a pathway that contributes to the total effect.  
> **Next**  How does the staffing slope change when we also account for income?  

Return to hiring. Districts with greater learning needs might hire more teachers and still have lower scores. Can we measure a hiring effect if need is missing?

Identification asks whether the available data and assumptions determine the quantity we want. For a causal staffing effect, we must be able to connect observed district comparisons to the outcomes under the specified staffing intervention. A coefficient being precisely computable from a dataset does not by itself make that connection.

For example, holding language share fixed may close a route through measured district composition. An unmeasured learning need could still affect teacher recruitment and scores. If that route remains, several causal effects can be compatible with the same observed association under different background stories. State which routes the controls address and which assumptions rule out the others. Estimation then uses the sample to calculate the quantity the identifying argument has defined.

Identification: do the data and assumptions determine the target?

Estimation: use the sample to calculate it.

### 36. Add income and inspect what changes

> **Previous**  Unmeasured learning needs could affect both hiring and scores.  
> **Next**  Does that income coefficient capture every way income could affect scores?  

Functional form means how the variables enter the equation. A straight line imposes a constant slope.

Adding district income changes the staffing coefficient to -0.069. This is much closer to zero than the short-model estimate. Do not summarize this as proof that staffing never matters. The sample contains observational comparisons, and the interpretation depends on the controls, functional form and remaining error relationships.

Use the result to ask a more informed question: how much independent staffing variation remains among districts with similar observed backgrounds? If that variation is small or systematically chosen, a causal claim may still be difficult. The next lesson will make 'holding other variables fixed' more concrete by removing their fitted contributions from both staffing and scores.

```text
. quietly regress score str el income

. matrix list e(b), format(%10.6f)

e(b)[1,4]
           str          el      income       _cons
y1   -0.068776   -0.488267    1.494517  640.315497
```

### 37. What question does the coefficient on income answer?

> **Previous**  The slope moves close to zero when we add income to the district model.  
> **Next**  What if some districts have no income record?  

Suppose income affects staffing, and staffing in turn affects scores.

Regress scores on both staffing and income.

If income increases, which part of its effect is excluded by fixing staffing?

**Solution**

The pathway through staffing is excluded. Even if the staffing slope has a causal interpretation, the income slope need not measure the total effect of income.

### 38. Keep the estimation sample fixed

> **Previous**  Fixing staffing excludes any effect of income that works through staffing.  
> **Next**  How can we split a slope change into a sample change and a model change?  

Some districts may have no recorded income. Adding income can change the predictors and remove districts. Which change moved the slope?

Suppose income is missing for some districts. A longer regression will drop those observations. Comparing its staffing coefficient with a short regression using all districts changes both the variables and the population represented by the sample. We cannot assign the entire movement to controlling for income.

Imagine eight districts, two with missing income. Refit the short model on the six complete cases. Comparing the two short fits isolates the sample change. Now add income on those same six cases. Only this last comparison isolates the change in specification. Missing records can still introduce selection bias. Our main example has complete data for all four hundred and twenty districts.

Compare identical observations

Then investigate why observations are missing

### 39. Separate two changes in one table

> **Previous**  Adding income can change both the model and which districts enter it.  
> **Next**  What can we infer if a fifth of districts lack income data?  

In a hypothetical sample, the short slope is \(-2.0\) for all 420 districts and \(-1.7\) for the 336 with recorded income.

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

### 40. Keep the sample fixed

> **Previous**  Refitting the short model on complete records creates a common comparison.  
> **Next**  Which two regressions should use the same complete records?  

Check who remains in the sample when income enters the regression.

A coefficient changes after adding income, but income is missing for 20% of observations. Why can you not attribute the entire change to controlling for income?

Separate the two changes: adding a regressor changes the comparison, while excluding incomplete records changes which observations contribute.

**Practice:** A coefficient changes after adding income, but income is missing for 20% of observations. Why can you not attribute the entire change to controlling for income?

### 41. Keep the sample fixed: explanation

> **Previous**  Only districts with recorded income can enter the longer regression.  
> **Next**  How can we check income’s contribution while keeping language share fixed?  

Complete cases have all required measurements. Selection bias can arise if the remaining districts differ systematically.

The comparison changes both the regressors and the estimation sample. Refit the short and long models on the same complete-case sample to isolate the specification change. Then consider whether missingness itself creates selection bias.

The comparison changes both the regressors and the estimation sample. Refit the short and long models on the same complete-case sample to isolate the specification change. Then consider whether missingness itself creates selection bias.

### 42. Explain an observed omitted-variable contribution

> **Previous**  Comparing models on the same rows isolates the change in controls.  
> **Next**  How closely do the two products reproduce the observed slope changes?  

Run lab_02.do. To explain the staffing slope change, multiply the score coefficient on language share by the slope of language share on staffing.

Run lab_02.do using schools.csv. Record the staffing slopes in the short model and the model with English-learner share. Multiply the longer-model language coefficient by the auxiliary staffing–language slope. Check that this product equals the staffing-coefficient movement, then explain why that identity does not identify a causal language effect.

Repeat the omitted-variable decomposition for income, retaining language share in every supporting equation. Verify the staffing-coefficient movement on one common sample. Write and run your own commands, then save the code, execution log and an explanation in your own words. The independent practice file is a worked reference.

[Practice Q03.3](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=3&q=03.3)

**Practice:** Repeat for income on the same districts. Keep language share in each regression, including the regression of income on staffing. Save your commands, log, output and interpretation.

### 43. Explain an observed omitted-variable contribution: explanation

> **Previous**  The supporting income regression must also include language share.  
> **Next**  Does a better fit justify a new control in a causal study?  

Multiply the two supporting slopes and check the result against the observed change in the staffing slope.

Use the full precision in your software. For the explanation, round to two decimal places. The short slope is about minus two point two eight. The adjusted slope is about minus one point one zero. Subtract the adjusted slope from the short one. The difference is about minus one point one eight. You can check this by multiplying the language coefficient, about minus zero point six five, by the auxiliary slope, about one point eight one.

The identity describes compatible least-squares fits on the same 420 observations. The negative language association and positive staffing–language association make the short staffing slope more negative. Neither component is automatically causal: language share can stand for measured district composition while other background differences remain unobserved. The numerical identity verifies the regression explanation, while the causal interpretation still requires substantive assumptions.

Omitting income changes the staffing slope by -1.032520. The full-model income slope times the income-on-staffing auxiliary slope, controlling for language share, gives the same value on 420 districts.

Original language contribution: \(-1.178512\).

Income contribution, retaining language share: \(-1.032520\).

Check compatible models and the same 420 districts.

### 44. Fit and causal validity are different properties

> **Previous**  On the same 420 districts, both products match the respective slope changes.  
> **Next**  How can a table make the reasoning behind each control clear?  

Week 2 measured how much variation the fitted line explains. Now try to improve that measure by adding a variable caused by training. Which research question would change?

R-squared measures the fraction of sample outcome variation accounted for by the fitted model. Adding a regressor cannot reduce ordinary R-squared on an unchanged sample, because OLS can always assign it a zero coefficient. This is a property of the optimization, not a guarantee that the extra variable belongs in the causal model.

A mediator or selection variable can improve prediction while changing or damaging the intended causal comparison. Conversely, a design with modest R-squared may identify a useful effect if its variation is credible. Evaluate fit, precision and identification as separate questions. Each is useful, but none replaces the others.

\(R^2=1-\dfrac{\sum_i e_i^2}{\sum_i(Y_i-\overline Y)^2}\)

**Practice:** If new skills improve predictions of earnings, should we control for them to study the total effect of training?

**Explanation:** Better predictions can come from using a consequence of training. Holding new skills fixed removes part of the total effect.

### 45. A useful control plan fits in a short table

> **Previous**  A variable can improve fit while blocking part of the effect we want.  
> **Next**  What new data could address the reason districts hire more teachers?  

Try one row for prior education. It is measured before training and could influence both participation and earnings. Add a row for skills acquired during training.

Start your control plan with one sentence about the policy and outcome. In the table, give each proposed variable a row. Say when it is measured and which path it could affect. A prior common cause can be a useful adjustment. A later mechanism can carry part of the total effect. A shared consequence can open a path when we condition on it.

Add a row for an important cause that you cannot measure. Say what it could do to the comparison and how you might learn more about it. This table gives a reader the reasoning behind your specification before they see the coefficient estimates.

For each proposed control, write a sentence about timing and a sentence about purpose.

This exercise reveals disagreements about the economic model before they become disagreements about software.

### 46. Use the design to decide what data to collect next

> **Previous**  Record when each variable is measured and which path it could affect.  
> **Next**  How should we explain the adjusted staffing result to a policy reader?  

Suppose grants for hiring teachers are allocated by lottery. Could random offers help separate hiring from learning needs? Week 14 studies when an offer can serve as an instrument.

If earlier learning difficulties drive teacher recruitment, prior outcome measurements may be useful. If unobserved stable district features are the main concern, repeated observations could help compare changes within a district. If policy assignment remains related to changing unobserved needs, a more credible source of assignment may be required.

These suggestions follow from different explanations of the error term. Do not collect a long list of convenient variables and hope one solves the problem. Start with the mechanism that threatens the comparison, then explain how the new data would help. Later panel-data and instrumental-variable lessons will develop two of these strategies in detail.

If earlier learning difficulties drive teacher recruitment, prior outcome measurements may be useful.

A useful offer must change hiring, be independent of hidden causes and affect scores only through hiring.

### 47. Write the result as an empirical argument

> **Previous**  Earlier test scores could help account for needs that prompted hiring.  
> **Next**  Could hiring itself change the share of students learning English?  

A coefficient is one part of the explanation.

A useful report starts with the staffing question and identifies a district as the observation. It then compares the short and adjusted slopes, keeping their units explicit. Explain the omitted-variable calculation and the reason each control was included. End with a specific remaining threat and a suitable next step.

Avoid saying that the model 'controls for everything'. Instead state exactly what was measured. Readers can then assess the remaining assumptions. This style of reporting is useful for a policy memo, a thesis application or a replication exercise because it connects the statistical result to the decision the analysis was intended to inform.

A useful report starts with the staffing question and identifies a district as the observation.

Avoid saying that the model 'controls for everything'.

**Practice:** Write one sentence about the comparison and one about a remaining concern.

**Explanation:** Among districts at the same English learner share, the prediction at 20 is about 2.20 points higher than at 22. Districts anticipating learning difficulties may be more likely to hire.

### 48. What evidence would change your control choice?

> **Previous**  A useful report ties each control to the question and names a remaining threat.  
> **Next**  Which staffing differences remain after we account for controls?  

Take the proposal to control for the share of pupils learning English.

Write one story in which the share predates staffing and another in which hiring attracts new families.

Name a measurement date that helps distinguish the stories.

**Solution**

Use the share recorded before the staffing decision for the first story. A later share could already reflect the policy. Document the timing and draw both paths before deciding.

### 49. From a control set to the information OLS uses

> **Previous**  A share measured after hiring could reflect families moving into the district.  
> **Week 4**  How much staffing variation is left to estimate that slope precisely?  

First separate the effect of changing the sample from the effect of adding income. Then ask what staffing differences are left for the regression to use.

The longer regression changes the comparison by holding the included controls fixed. The omitted-variable calculation explains why a short slope can differ from a longer slope even on the same sample. Neither calculation establishes that all important causes have been observed.

We next study the properties of the estimator. Partialing out will show exactly which sample variation remains after removing the linear information in the controls. We can then ask what assumptions make that remaining comparison informative about the intended coefficient.

On the same districts, which staffing differences remain after removing what the measured controls predict?

[Practice Q03.5](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=3&q=03.5)

**Practice:** Income is missing for one district in five. Specify the intermediate regression that separates a sample change from a control change.

**Explanation:** First refit the model without income on districts with recorded income. Compare it with the model including income on exactly those districts. Week 4 asks how much staffing variation remains.

## Appendix

Further examples, practice and technical derivations for study after class.

### 50. Why can adding a regressor change a slope?

> **In class**  The adjusted slope uses the staffing variation left after fitting the controls.  
> **Next**  Would a zero average residual rule out unmeasured learning needs?  

A raw comparison can mix several observed differences.

The simple regression used staffing alone to describe score differences. A longer regression can hold specified characteristics, such as language share, fixed while comparing staffing. These are different observed comparisons, so their slopes need not agree.

We first write that longer relationship and solve the multiple-regression fitting problem. We then derive the omitted-variable expression and check the actual same-sample coefficient movement. The algebra explains how a slope can change. The causal claim still depends on whether the longer comparison addresses the important common causes.

A short and a longer regression describe different conditional comparisons.

Derive the difference before interpreting observed coefficient movement.

### 51. Recall the difference between an error and a residual

> **Previous**  The short model can mix staffing differences with language differences.  
> **Next**  What can we say about the coefficient on English learner share?  

A property of a fitted line is not a test of the design.

An error is the part of the population outcome outside the included relationship. A residual is observed outcome minus fitted outcome after we estimate the model. OLS with an intercept makes the sample residuals sum to zero. That calculation can hold even when staffing is related to an important omitted factor.

For example, districts might recruit teachers because their students need extra help. The resulting staffing measure can be related to learning needs inside the error. Before looking at any new output, explain why a zero average residual would not rule out this possibility. We need an argument about the population relationship, not only a check that the software solved the least-squares problem.

\(e_i=Y_i-\widehat Y_i\)

\(\sum_i e_i=0\) with an OLS intercept

### 52. Interpret a control coefficient cautiously

> **Previous**  A fitted residual can average zero even when hiring responds to learning needs.  
> **Next**  Which routes matter when we draw the total effect of training on earnings?  

The variable may be useful without having a causal interpretation.

The coefficient on English-learner share is an adjusted district association. It is measured in score points per percentage-point change in the share, holding the listed regressors fixed. It is not the effect on an individual student of learning English or changing language status.

The staffing study may include this variable to address a possible source of confounding, without trying to identify the causal effect of language composition itself. Not every coefficient in a causal model has the same research status. In a report, identify the policy coefficient of interest and explain the role of supporting controls. This makes the interpretation more useful than presenting a list of significant variables with no target question.

The coefficient on English-learner share is an adjusted district association.

The staffing study may include this variable to address a possible source of confounding, without trying to identify the causal effect of language composition itself.

### 53. DAG practice: preserve the intended effect

> **Previous**  The coefficient describes an adjusted association across districts.  
> **Next**  What would we need to interpret a comparison at fixed skills as a direct effect?  

Follow the direct route from training to earnings and the route through skills separately.

Training can affect earnings directly and through acquired skills. The target is the total effect of training. Use the diagram to explain what conditioning on acquired skills removes. Does the graph alone guarantee that an adjusted regression identifies a direct effect?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&mode=class&page=53&v=6308a1f2e409). Try an available control and trace which routes open or close.

**Practice:** Training can affect earnings directly and through acquired skills. The target is the total effect of training. Use the diagram to explain what conditioning on acquired skills removes. Does the graph alone guarantee that an adjusted regression identifies a direct effect?

### 54. DAG practice: preserve the intended effect: explanation

> **Previous**  The graph shows a direct route and a second route through new skills.  
> **Week 4**  How much staffing variation is left to estimate that slope precisely?  

Holding skills fixed removes one route. For a direct effect, specify how skills could be held fixed and check that trained and untrained workers can be compared at that skill level.

Conditioning on skills closes the route \(X\rightarrow M\rightarrow Y\), removing a mechanism included in the total-effect question. The direct route \(X\rightarrow Y\) remains in the diagram. A skills-held-fixed comparison therefore concerns a different target.

A direct-effect estimate also needs suitable assumptions about treatment assignment, mediator–outcome confounding, intervention meaning, support and the fitted model. Adding a post-training mediator is not, by itself, evidence that these conditions hold. Start with the intended effect, then justify the control choice.

Conditioning on skills closes the route \(X\rightarrow M\rightarrow Y\), removing a mechanism included in the total-effect question. The direct route \(X\rightarrow Y\) remains in the diagram. A skills-held-fixed comparison therefore concerns a different target. A direct-effect estimate also needs suitable assumptions about treatment assignment, mediator–outcome confounding, intervention meaning, support and the fitted model. Adding a post-training mediator is not, by itself, evidence that these conditions hold. Start with the intended effect, then justify the control choice.

## Worked example · Which way does the slope move?

**Class slide 18**  Give the omitted factor two roles. Income can predict both staffing and scores.

In a constructed district model, higher income predicts higher scores at a fixed class size. Richer districts also have smaller classes.

Does omitting income make the class size slope more positive or more negative?

Income predicts both class size and test scores. Leaving income out gives smaller classes some of the credit for the advantage of richer districts.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=03&slide=11&v=6308a1f2e409&study=4f759bd411f4#example)

**Next**  What does the schooling slope include when ability is left out?
