# 15. Binary response: logit, probit and interpretation

Estimate a binary-outcome model and report effects on the probability scale.

## Full class

### 01. How should we model a mortgage decision probability?

> **Week 14**  Choosing an instrument required a story about the comparison. We still need that care when the outcome is a yes or no.  
> **Next**  How does switching the event from denial to approval change the rate?  

In Week 7 we coded mortgage denial as 1 and approval as 0. The straight line could predict a chance below zero. What part of that model can we keep?

Imagine a bank tells an applicant the predicted chance of denial is negative. Something has gone wrong. Which part of our earlier model do we need to change?

Start with a hundred comparable applications and twelve denials. Code denial as one. The average is twelve hundredths, so the observed denial rate is twelve percent.

We can still multiply each input by its coefficient and add the intercept. Call that number an index. Think of it as a score. A score of minus two makes sense even though a probability of minus two does not.

The new step is to pass that score through a curve that returns a probability. Logit and probit are named for two different choices of curve. Before trying either, check which event the number one represents.

Among 100 comparable applications, 12 denials give an average of \(12/100=0.12\). The event we code as 1 determines what that average measures.

Keep the intercept and weighted sum of inputs. Call the result an index, or score. A score of −2 is possible.

Convert the score into a probability using a curve. Logit and probit use different curves, each keeping the prediction between 0 and 1.

**Practice:** If a score is negative, should we automatically record a predicted probability of zero?

**Explanation:** No. The curve assigns the probability. For the logit and probit models a finite negative score still gives a positive probability.

### 02. Which event is coded one?

> **Previous**  A probability model converts a weighted score into a chance of denial.  
> **Next**  What turns a score that can take any value into a probability?  

A file contains 20 denials and 80 approvals. A model uses a single constant to describe the denial rate.

Record the sample mean of the denial indicator. Then reverse the coding.

How would the interpretation of an increase in the predicted probability change?

**Solution**

The mean is 0.20 for denial and 0.80 for approval. With the second coding an increase means a higher approval probability. State the event before interpreting a sign.

### 03. Build a probability from an unrestricted index

> **Previous**  The same 100 decisions give a denial rate of 20% and an approval rate of 80%.  
> **Next**  Can we read a bank’s raw index as a denial probability?  

In Week 7 a straight line gave a predicted probability directly. What if the line gives a score first? Let \(X\) be payment divided by income and write \(z=a+bX\).

Think of two tasks. Rank the applications by a score, then convert each score into a probability. What goes wrong if we report the score itself as a probability?

The index is just the straight line we already know. Multiply payment burden by its slope and add the intercept. We can get a negative score, or a score larger than one.

The logistic curve solves the range problem. Start with a score of zero. The exponential of zero is one. Add one in the denominator and we get one half. For any score the exponential stays positive, so the probability stays between zero and one.

Move the score from minus two to zero and then to two. In this symmetric example the two increases match. Predict what happens if we move the same distance again.

The index \(z\) is a score. Its intercept is \(a\) and its slope is \(b\). The score can be negative or greater than 1.

The logistic curve converts the score to a denial probability. \(p=1/[1+\exp(-z)]\). At \(z=0\), the exponential is 1, giving \(p=1/2\).

At \(z=-2,0,2\), the probabilities are about \(0.119,0.500,0.881\). These two increases happen to match. Will the next increase match?

**Practice:** A student reports an index of 2 as a 200% chance of denial. What should the report say?

**Explanation:** The index is a score. The fitted logistic probability at a score of 2 is about 0.881, or 88.1%.

### 04. What is an index doing inside a probability model?

> **Previous**  A logistic curve maps each index value to a probability between zero and one.  
> **Next**  Return to scores of −2, 0 and 2. What happens if we move two more units to 4?  

Suppose a bank uses an index \(z=-3+5r\), where \(r\) is the payment-to-income ratio stored as a fraction.

Calculate the index at ratios of 20, 40 and 60 percent.

Could these index values be reported as denial probabilities?

Payment share | 20% | 40% | 60%
--- | --- | --- | ---
Index | ? | ? | ?

**Solution**

Payment share | 20% | 40% | 60%
--- | --- | --- | ---
Index | −2 | −1 | 0

The indices are \(-2,-1,0\). They rank the applications. A probability requires a mapping that keeps the result between zero and one.

### 05. Did the probability rise by the same amount twice?

> **Previous**  The index ranks applications but can take negative values.  
> **Next**  How can crossing a threshold turn a score into a probability?  

The logistic curve is symmetric around its midpoint. The first three scores, −2, 0 and 2, happen to give equal increases in probability. Try one more step.

Look back at the first three scores. The two increases in denial probability actually look equal. We chose points on opposite sides of a symmetric curve. What happens if we keep going? From zero to two the predicted probability rises from fifty percent to about eighty eight percent. From two to four it rises from about eighty eight to about ninety eight percent. The score rose by two each time. Why would adding another thirty eight percentage points near the top be impossible?

From 0 to 2, predicted denial rises from 50.0% to 88.1%. The increase is 38.1 percentage points.

From 2 to 4, it rises from 88.1% to 98.2%. The same two-unit step adds only 10.1 percentage points.

**Practice:** If the previous increase of 38.1 points continued from 88.1%, what would go wrong?

**Explanation:** We would predict 126.2%. A probability cannot exceed 100%. A curve that levels off can respect the upper bound.

### 06. Turn a score into a probability

> **Previous**  Near the upper limit there is little probability left to gain.  
> **Next**  How do logit and probit convert an index into a probability?  

Why do these curves flatten near zero and one? Suppose the application results in denial when its score \(z\) reaches an unobserved threshold \(T\).

Why did the same increase in the score have a smaller effect near the top of the curve? Imagine a model in which the score must reach a threshold for denial. The threshold can vary across applications for reasons we do not observe.

Picture a hundred equally likely thresholds. If the current score reaches thirty of them, the predicted chance of denial is thirty percent.

The cumulative distribution function gives the probability that the threshold falls at or below a particular score. We assume the same threshold distribution for the applicants we compare.

Raise the score by one unit. Only thresholds between the old and new scores add to the probability. The logistic and normal curves put more thresholds near the middle. Which parts of the curve should be steepest?

For illustration, imagine 100 equally likely thresholds. If 30 are at or below the score, the model gives a 30% probability of denial.

The cumulative distribution function (CDF) counts probability up to a cutoff. For a common threshold distribution, \(F(z)=P(T\le z)\).

Raising the score adds only the thresholds it crosses. The same increase can cross many in the middle and few near the ends.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=15&mode=class&page=6&v=9f05888e8466).

**Practice:** If the score now reaches 37 of those 100 thresholds, by how many percentage points did the denial probability change?

**Explanation:** It rose from 30% to 37%, an increase of 7 percentage points. The new level is 37%. The change in probability is 0.07.

### 07. Logit and probit keep fitted probabilities in range

> **Previous**  A probability model can turn an unrestricted index into the fraction of thresholds it crosses.  
> **Next**  How far apart are the two probabilities at an index of negative one?  

In logit the threshold follows a logistic distribution, whose cumulative probability is \(\Lambda\). Probit uses the standard normal cumulative probability \(\Phi\). Both give one half at \(z=0\).

A cumulative distribution function gives the probability that a reference variable is at or below a given value. Logit uses the logistic function, written capital Lambda. Plug the index z into the displayed formula to get a probability. Probit uses capital Phi. Find z on a standard normal curve and take the area to its left.

Follow the logit curve. At minus four, the probability is under two percent. At minus one, it rises to about twenty-seven percent. At zero, it reaches half. At two, it is about eighty-eight percent. At four, it is close to one, but still below it.

Both models give a probability of one half when the index is zero. At an index of one, logit gives about 0.731 and probit about 0.841. The same index can produce different probabilities. When you compare fitted models, use the same applicant inputs, then compare the resulting probabilities. The coefficients describe the index on its own scale.

Logit: \(p(X)=\Lambda(z)=1/(1+e^{-z})\)

Probit: \(p(X)=\Phi(z)\), area under a standard-normal curve left of \(z\)

Both models map the index \(z=a+bX\) to a probability strictly between zero and one.

### 08. Evaluate two probability curves at the same point

> **Previous**  Both curves give a probability of one half at an index of zero.  
> **Next**  Why can a yes-or-no decision hide the scale of the underlying score?  

For an index of \(-1\), a standard normal table gives \(\Phi(-1)\approx0.159\).

Compute \(1/(1+e^1)\) for the logistic curve. Repeat both calculations at zero.

What does this tell us about comparing raw coefficients?

**Solution**

At \(-1\), logit gives about 0.269 and probit about 0.159. Both give 0.5 at zero. Different scales can describe similar probabilities after fitting. Compare fitted probabilities for common inputs.

### 09. Why fix the scale of an unobserved index?

> **Previous**  The two curves can assign different probabilities to the same index value.  
> **Next**  What does a one-unit increase in the input change in a logit model?  

Imagine denial occurs whenever a hidden score \(a+bX+e\) exceeds zero. We observe only the decision.

Multiply every part of the score, including the error, by two.

Could the observed decisions reveal that change?

**Solution**

The sign never changes. The binary outcomes cannot identify the overall scale. Probit fixes the error variance at one. Logit uses the standard logistic distribution.

### 10. A logit coefficient changes log odds

> **Previous**  Doubling every term in the hidden score leaves the decision unchanged.  
> **Next**  What happens if we double the odds of denial starting at 20%?  

For denial probability \(p\), the odds compare the chance of denial with the chance of approval. A logit slope measures the change in the logarithm of those odds.

Start at a denial probability of 0.20. Its odds are the probability of denial divided by the probability of no denial. Divide 0.20 by 0.80 to get 0.25, or one to four.

Logit says the log of those odds equals the index. A one-unit increase in X adds b to the log odds. On the odds scale, that multiplies the starting odds by the exponential of b. To convert odds back to a probability, divide the odds by one plus the odds.

Use b equal to 0.5. At a starting probability of 0.20, the new probability is about 0.292. At a starting probability of 0.50, it is about 0.622. The same change in log odds produces different changes in probability. State the starting and ending input values when you report a fitted comparison.

Odds
\(\dfrac{p}{1-p}\)

At 20% probability the odds are \(0.20/0.80=0.25\). Given odds \(o\), recover the probability as \(o/(1+o)\).

Log odds
\(\log\!\left(\dfrac{p}{1-p}\right)=a+bX\)

When \(b=0.5\), increasing \(X\) by one moves a probability of \(0.20\) to \(0.292\) and a probability of \(0.50\) to \(0.622\).

### 11. Does doubling the odds double the probability?

> **Previous**  The slope measures a change in log odds, so the starting probability matters.  
> **Next**  What if the same doubling starts at a probability of one half?  

Focus on denial among applicants. The odds compare denials with approvals.

Suppose a bank denies one application in five.

The odds are one denial for every four approvals.

Double the odds and we have one denial for every two approvals, so one out of every three applications is denied.

A denial probability of \(1/5\) leaves an approval probability of \(4/5\).

Denial odds are \((1/5)/(4/5)=1/4\).

Double the odds to \(1/2\). The probability becomes \(1/(1+2)=1/3\).

### 12. How does a logit slope multiply odds?

> **Previous**  Doubling those odds raises the probability from one fifth to one third.  
> **Next**  Does a logit slope of 0.5 mean a gain of 50 percentage points?  

Double the odds again. A logit coefficient of \(\log 2\) for an indicator does the same when we switch it on and hold the other inputs fixed.

Exponentiate the difference to find the odds multiplier.

Begin at probability 0.5 instead of 0.2. Compare the two probability changes.

**Solution**

Odds rise from 1 to 2. Probability rises from \(1/2\) to \(2/3\), a gain of about 16.7 percentage points. Starting at 0.2 gave a gain of about 13.3 points.

### 13. Logit coefficient

> **Previous**  The same odds multiplier can produce different probability changes.  
> **Next**  How do we translate a logit coefficient into a probability change?  

Would the same change in log odds have the same probability effect at every starting point?

In a logit model, the coefficient is one half. A student says that a one unit increase in the predictor raises the probability by fifty percentage points. What is wrong with that interpretation?

Name the coefficient’s index scale. Use the two starting-probability examples to explain why no single probability increase follows from the coefficient alone.

[Practice Q15.3](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=15&q=15.3)

**Practice:** Why is a logit coefficient of 0.5 not a 50-percentage-point increase in probability?

### 14. Logit coefficient: explanation

> **Previous**  Interpreting the slope requires a starting point for the comparison.  
> **Next**  Where on the probit curve does a small change matter most?  

Translate the coefficient into predicted probabilities for a stated comparison.

It is a change in the log odds per unit of the regressor, conditional on the specification. The probability change depends on the starting index and other covariates. Report an explicit prediction contrast or marginal effect, meaning a local probability slope, to discuss probabilities.

It is a change in the log odds per unit of the regressor, conditional on the specification. The probability change depends on the starting index and other covariates. Report an explicit prediction contrast or marginal effect, meaning a local probability slope, to discuss probabilities.

### 15. Probit also uses an index coefficient

> **Previous**  Choose two input values and compare their predicted probabilities.  
> **Next**  How much does the probit curve flatten near its upper limit?  

Follow the probit curve as payment burden rises. The index slope moves us along the curve. Its height gives a probability, and its steepness tells us how fast that probability changes.

In probit, a plus b times X determines a location on the standard-normal curve. Capital Phi is the cumulative area to that location. Lowercase phi is the density, the height of the bell curve there. A small index movement adds approximately its width times that local height to the cumulative probability.

The probability slope is therefore b times phi evaluated at the index. The partial-derivative symbol means a local change in probability per small X change, holding other predictors fixed. At an index of zero the density is about 0.399. Farther in either tail it is smaller. A coefficient times an X change moves the index, while the probability change also depends on the starting location. For a finite policy-sized contrast, compute both probabilities directly.

Probit: \(p=\Phi(a+bX)\)

Local slope: \(\partial p/\partial X=b\phi(a+bX)\)

\(\Phi(z)\) is area to the left of \(z\). An extra narrow strip adds roughly its width times the density height \(\phi(z)\). That is why the local slope multiplies \(b\) by this height.

### 16. When does the same index change have less effect?

> **Previous**  The local probability slope depends on the height of the normal density.  
> **Next**  Which candidate better predicts one denial followed by one approval?  

A probit index rises by 0.5. Compare a move from 0 to 0.5 with a move from 2 to 2.5.

The corresponding cumulative normal values are 0.5000, 0.6915, 0.9772 and 0.9938.

Compute the gains. Which part of the curve is flatter?

**Solution**

The first gain is 19.15 percentage points and the second is 1.66. Near the upper boundary there is little probability left to gain.

### 17. Compare two candidate models on observed events

> **Previous**  An index increase of 0.5 adds far less probability near the upper limit.  
> **Next**  What factor does an approval contribute to the likelihood?  

Two independent decisions are observed, a denial followed by an approval. The likelihood is the probability a model assigns to these observed outcomes given the inputs. Which model gives the pair more support?

Two independent applications come in. The first is denied. The second is approved. Model A gives the first a denial probability of eight tenths. It gives the second a denial probability of two tenths, so the probability of approval is eight tenths. Multiply eight tenths by eight tenths. The probability of seeing both outcomes is sixty four hundredths. Under model B, each observed event has probability four tenths. Their product is only sixteen hundredths.

With the outcomes held fixed, this product is the likelihood as a function of the model's coefficient choices. The first candidate gives more support to the observed event pattern. Maximum likelihood chooses coefficients that maximize this support within the specified model. The product argument uses conditional independence of applications. Clustered or dependent data require corresponding modeling and inference care. We now write the same calculation for all applications.

Observed \((Y_1,Y_2)=(1,0)\)

Candidate A: \(0.8(1-0.2)=0.64\)

Candidate B: \(0.4(1-0.6)=0.16\)

### 18. How much probability did the model give the observed decision?

> **Previous**  The likelihood rewards models that assign high probability to observed decisions.  
> **Next**  How do we fit one model to all the observed decisions?  

Three applications result in denial, approval and denial. Predicted denial probabilities are 0.8, 0.3 and 0.6.

For the approval, use the probability of approval rather than denial.

Under conditional independence, multiply the three probabilities of the observed decisions.

Application | 1 | 2 | 3
--- | --- | --- | ---
Observed | Denial | Approval | Denial
Denial probability | 0.8 | 0.3 | 0.6
Probability of decision | ? | ? | ?

**Solution**

Application | 1 | 2 | 3
--- | --- | --- | ---
Observed | Denial | Approval | Denial
Denial probability | 0.8 | 0.3 | 0.6
Probability of decision | 0.8 | 0.7 | 0.6

The product is \(0.8(1-0.3)0.6=0.336\). Each row contributes the probability the model placed on what happened.

### 19. Maximum likelihood chooses probabilities that support the observed events

> **Previous**  For an approval, use one minus the predicted denial probability.  
> **Next**  Which model gives more support to the same three mortgage decisions?  

A Bernoulli outcome takes values zero and one. For independent decisions given the inputs, denial contributes \(p_i\) and approval contributes \(1-p_i\). A zero exponent turns the unused factor into 1. Choose coefficients that maximize the product \(L\) or its log \(\ell\).

Let theta denote the list of coefficients and p i of theta the predicted denial probability for applicant i. A Bernoulli outcome is a single zero-or-one event. A denial contributes its predicted probability p i, and an approval contributes one minus p i. The exponents in the formula select one of these contributions.

Suppose three independent applications have the same denial probability. We observe two denials and one approval. Try a probability of one fifth. Raising it to one half makes this sequence more likely. At two thirds, the likelihood peaks. At nine tenths, the approval becomes so unlikely that the product falls.

Given the observed inputs, assume the applications are independent. The capital product symbol multiplies their probabilities, as in the two-applicant example. This product is the likelihood as a function of the coefficients. Taking logs changes the product to a sum. The logarithm is increasing, so the coefficient values that maximize the sum also maximize the product. With the fit in hand, we return to the probability scale for the comparisons we want to report.

\(L(\theta)=\prod_i p_i(\theta)^{Y_i}[1-p_i(\theta)]^{1-Y_i}\)

\(\ell(\theta)=\sum_i\{Y_i\log p_i+(1-Y_i)\log(1-p_i)\}\)

\(\theta\) collects the coefficients. The product sign \(\prod\) means multiply and the sum sign \(\sum\) means add.

### 20. Compare two fits using the same applications

> **Previous**  For independent decisions, multiply the probabilities of the events observed.  
> **Next**  Why can we compare sums of logs instead of products of probabilities?  

Return to the three applicants with different risks. The first model gave denial probabilities 0.8, 0.3, and 0.6. A second gives 0.7, 0.2, and 0.5. The decisions were denial, approval, and denial.

Compute the second likelihood. Compare it with 0.336 from the first model.

Why must we use the same observations?

**Solution**

The second likelihood is \(0.7(0.8)0.5=0.28\). The first model assigns greater joint probability to these decisions. Likelihoods of different samples describe different events.

### 21. Why take logs before adding the contributions?

> **Previous**  The first fit assigns greater probability to this sequence of decisions.  
> **Next**  What single probability best fits two denials in five decisions?  

For the first model the likelihood is \(0.8(0.7)0.6\).

Write its logarithm as the sum of three terms. The second likelihood was 0.28.

Which value is larger when both log likelihoods are negative?

**Solution**

The log likelihoods are about \(-1.091\) and \(-1.273\). The first is larger. The logarithm preserves order and avoids multiplying many tiny numbers.

### 22. Find the best constant probability by hand

> **Previous**  Taking logs preserves the ranking of positive likelihoods.  
> **Next**  What if one cutoff predicts every denial and approval correctly?  

As a check on the software’s objective, fit a single denial probability \(p\) to five independent decisions. Two applicants are denied. Does the optimum recover the sample share from Week 7?

The log likelihood is \(2\log p+3\log(1-p)\). Its slope is \(2/p-3/(1-p)\).

Set the slope to zero. Why is the solution a maximum?

**Solution**

Setting the derivative to zero gives \(2(1-p)=3p\), so \(p=2/5\). The derivative is positive below 0.4 and negative above it. The best common probability is the denial share.

### 23. What if one input predicts every decision perfectly?

> **Previous**  The likelihood peaks at the observed denial share of two fifths.  
> **Next**  Why are the reported probit and logit slopes so different?  

Suppose every applicant above a cutoff is denied and every applicant below it is approved. Nobody lies exactly at the cutoff.

Let the index be \(b\) times distance above the cutoff. Increase positive \(b\) again and again.

Why might software fail to return a finite slope?

**Solution**

Predicted probabilities move closer to the observed zeros and ones without reaching them at a finite slope. This is complete separation. Check coding and overlap before interpreting any reported coefficient.

### 24. Compare the actual fitted probit and logit scales

> **Previous**  Perfect separation can keep the likelihood rising as the slope grows.  
> **Next**  Which results can we compare for the same change in payment burden?  

Here pir is payment divided by income. Stata’s \(z\) column divides each estimate by its robust standard error to test zero. It is separate from the prediction index.

Find the payment-burden coefficient in each fit. It is 2.968 in probit and 5.884 in logit. These numbers multiply the input in different indexes. The functions then turn the indexes into probabilities at different rates.

To compare the fits, hold the input values and sample fixed. Predict denial probabilities at the same payment burdens under both models. If you want a change, subtract the two probabilities within each model first. Now we can compare predicted probabilities at the same payment burdens. Which borrowers do the two models disagree about most?

```text
. probit deny pir, vce(robust)
        deny | Coefficient  std. err.      z    P>|z|     [95% conf. interval]
         pir |   2.967907   .4653217     6.38   0.000     2.055893    3.879921
       _cons |  -2.194159   .1649761   -13.30   0.000    -2.517506   -1.870812

. logit deny pir, vce(robust)
        deny | Coefficient  std. err.      z    P>|z|     [95% conf. interval]
         pir |   5.884498   .9999333     5.88   0.000     3.924664    7.844331
       _cons |  -4.028432   .3589036   -11.22   0.000     -4.73187   -3.324994
```

### 25. Which output numbers belong on a common scale?

> **Previous**  The fitted coefficients multiply payment burden on different index scales.  
> **Next**  How does predicted denial change when payment burden rises from 30% to 40%?  

Use the same applicants and compare payment ratios of 0.30 and 0.40 in both models. These are fractions of income.

Compute the two fitted indexes for each model, then use the corresponding probability curve or Stata’s margins command.

Why compare probability gaps instead of dividing the two reported slopes?

**Solution**

The probit increase is about 6.08 percentage points and the logit increase about 6.36. Both changes measure denial probability for the same change in payment burden. Dividing raw slopes compares different index scales.

### 26. Predict probabilities at meaningful ratio values

> **Previous**  Both models express changes in denial probability on the same scale.  
> **Next**  How should we enter a five-point increase in the payment ratio?  

Read each model’s probability at 0.30 and 0.40. Subtract within the model, then multiply by 100.

Compare the same applicants and the same two payment burdens. At zero point three zero the probit denial probability is about nine point six percent. At zero point four zero it is about fifteen point seven percent. Use unrounded predictions. The change is six point zero eight percentage points.

Now read the logit predictions. The change is six point three six percentage points. Logit predicts a slightly larger increase here. The raw index slopes could not tell us that. For uncertainty about either change, use the covariance between its two predictions.

Probit \(100(0.1569683-0.0961532)\approx6.08\) percentage points.

Logit \(100(0.1578074-0.0942269)\approx6.36\) percentage points.

[Compare two curves](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=15&mode=class&page=26&v=9f05888e8466). Start at a payment ratio of 0.30. Compare changes within each model.

```text
. margins, at(pir=(.3 .4 .5))
Expression: Pr(deny), predict()
          1  |   .0961532   .0069017    13.93   0.000      .082626    .1096803
          2  |   .1569683   .0101166    15.52   0.000     .1371402    .1767965
          3  |   .2387884    .024485     9.75   0.000     .1907987    .2867781

. margins, at(pir=(.3 .4 .5))
Expression: Pr(deny), predict()
          1  |   .0942269   .0071278    13.22   0.000     .0802567    .1081972
          2  |   .1578074   .0105965    14.89   0.000     .1370387    .1785762
          3  |   .2523377   .0302665     8.34   0.000     .1930163     .311659
```

### 27. Check the unit of a policy-sized change

> **Previous**  Probit predicts a rise of 6.08 percentage points and logit predicts 6.36.  
> **Next**  How can we measure the effect of a very small change in payment burden?  

Use a separate example to check the units. A payment ratio stored as a fraction rises from 0.30 to 0.35. Suppose the logit index slope is 4.

Calculate the index change first. Then take a baseline logit index of zero.

What is the probability change in percentage points?

**Solution**

The index rises by \(4(0.05)=0.20\). The probability rises from 0.5 to about 0.5498, or 4.98 percentage points. Feeding in 5 instead of 0.05 would change the question.

### 28. A marginal effect is a local probability slope

> **Previous**  A move from 30% to 35% changes the input by 0.05.  
> **Next**  Where is the logit curve steepest when the index slope is constant?  

For continuous payment burden \(X\), a marginal effect is a local probability slope. For an indicator \(D\) with only two possible values, switch it from 0 to 1 and compare the two predictions at fixed other inputs.

Start with one applicant. Raise the payment burden by a very small amount and see how quickly the predicted probability of denial changes. That local slope is the marginal effect. Mathematically it is a derivative. In logit, multiply the coefficient by the probability and by one minus that probability. In probit, multiply by the normal density at the index.

Let the index equal the input. On the left, the tangent is nearly flat. In the middle, the same small input change has a much larger effect on the fitted probability. On the right, the curve is nearly flat again.

For a zero-or-one regressor, the meaningful change is usually the probability at one minus the probability at zero, with a specified treatment of other covariates. A derivative treating the indicator as continuous would answer a different mathematical question. Define the change before asking software for an effect.

Logit slope
\(\frac{\partial p}{\partial X}=b\,p(1-p)\)

Probit slope
\(\frac{\partial p}{\partial X}=b\,\phi(z)\)

Here \(X\) enters the index \(z\) linearly with coefficient \(b\). The standard normal density is \(\phi\).

Binary switch
\(p(D=1,X)-p(D=0,X)\)

### 29. Why is the marginal effect largest near the middle?

> **Previous**  The marginal effect is the slope of the probability curve at a given input.  
> **Next**  How do we summarize slopes that differ across applicants?  

For the logistic curve, differentiating \(p=1/(1+e^{-z})\) gives \(dp/dz=p(1-p)\).

When \(z=a+bX\), a small input change has slope \(bp(1-p)\).

At \(b=2\), compare this slope for probabilities 0.1, 0.5 and 0.9.

Probability | 0.1 | 0.5 | 0.9
--- | --- | --- | ---
Local slope | ? | ? | ?

**Solution**

Probability | 0.1 | 0.5 | 0.9
--- | --- | --- | ---
Local slope | 0.18 | 0.50 | 0.18

The slopes are 0.18, 0.50 and 0.18 per input unit. Since \(p(1-p)=1/4-(p-1/2)^2\), the maximum magnitude occurs at 0.5 for a constant index slope.

### 30. An average marginal effect averages individual slopes

> **Previous**  The probability slope is largest in magnitude at a probability of one half.  
> **Next**  What changes when we average the inputs before calculating the slope?  

The average marginal effect (AME) averages slopes evaluated at each applicant’s own inputs. A probit AME of 0.5665 per unit suggests about 0.57 percentage points for an increase of 0.01. The logit example uses two hypothetical applicants.

A marginal effect for a continuous predictor is the local probability slope at specified covariates. Because logit and probit are nonlinear, this slope can differ across applicants. An average marginal effect, abbreviated AME, evaluates the slope at each observed applicant's covariates and averages the results. It is not generally the slope at the average covariate values.

For the mortgage data, the average probit slope is about zero point five six six five per unit of payment burden. Now set that example aside. In the simple logistic model below, the index equals X. Take two applicants. One has X equal to minus two. The other has X equal to positive two. The slopes are the same, about zero point one zero five, so their average is also zero point one zero five. The average input is zero. At zero, the slope is one quarter. The order of averaging matters because the curve bends.

\(AME=\dfrac1n\sum_i\left.\dfrac{\partial p(X)}{\partial X_j}\right|_{X=X_i}\)

Constructed logit with \(z=X\): \(X=(-2,2)\Rightarrow AME\approx0.105\).

At mean \(X=0\), slope \(=0.25\).

```text
. margins, dydx(pir)

Average marginal effects                                 Number of obs = 2,380
Model VCE: Robust

Expression: Pr(deny), predict()
dy/dx wrt:  pir

------------------------------------------------------------------------------
             |            Delta-method
             |      dy/dx   std. err.      z    P>|z|     [95% conf. interval]
-------------+----------------------------------------------------------------
         pir |   .5664828   .0866687     6.54   0.000     .3966153    .7363504
------------------------------------------------------------------------------
```

### 31. A partial effect at average inputs is a different object

> **Previous**  An average marginal effect averages the slopes at each applicant’s own inputs.  
> **Next**  What does adding the atmeans option change in Stata?  

Average partial effect (APE) means average the slopes. Partial effect at the average (PEA) means average the inputs first.

Call applicant i's fitted index z. Capital G converts the index into a probability. Lowercase g measures how steep that curve is at the index. Suppose a continuous predictor enters the index once, with coefficient b and no interactions. To get the probability slope, multiply b by the slope of the curve at that applicant's index.

The average partial effect calculates that slope for each applicant and then averages the slopes. It is also called the average marginal effect. The partial effect at the average reverses the order. Average each input first. Use those average inputs to form one index and evaluate the slope there. The curve is nonlinear, so the two calculations can give different values.

For an indicator, compute the difference between the two fitted probabilities at one and at zero with the other inputs fixed. Then average those differences if the question concerns the average contrast for the observed applicants.

For a continuous input entering index \(z_i\) once and linearly, \(g(z_i)\) is the response curve’s slope.

\(APE_j=AME_j=n^{-1}\sum_i g(z_i)b_j\).

\(PEA_j=g(z_{\mathrm{mean}})b_j\), where \(z_{\mathrm{mean}}\) uses the average inputs.

For an indicator, compare the fitted probabilities at zero and one.

### 32. Distinguish an average slope from a slope at average inputs

> **Previous**  A slope at average inputs can differ from the average of individual slopes.  
> **Next**  Which calculation keeps the observed mix of mortgage applicants?  

In Stata, dydx(pir) requests a probability slope for payment burden. The atmeans option first sets inputs to their sample averages.

Look at the margins command for the mortgage model. The derivative option asks for the slope with respect to the payment to income ratio. Which slopes does Stata average? What changes when you add the option called at means? Explain how you would handle an indicator instead.

[Practice Q15.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=15&q=15.2)

**Practice:** For the mortgage probit model, explain what margins, dydx(pir) averages and what adding atmeans changes. Which reported quantity uses the observed covariate distribution? How should an indicator regressor be handled?

### 33. Distinguish an average slope from a slope at average inputs: explanation

> **Previous**  The two calculations differ in when they take the average.  
> **Next**  Why use both endpoint predictions for a move from 30% to 40%?  

Averaging slopes across applicants differs from evaluating a single slope at average inputs.

The average marginal effect averages the model’s input-specific local slopes over the observed applications. An atmeans calculation evaluates the slope at a single mean-input vector. Nonlinearity makes them generally different. Use a finite zero-to-one contrast for an indicator, with a clear reference population. Neither fitted probability comparison is automatically causal.

The average marginal effect averages the model’s input-specific local slopes over the observed applications. An atmeans calculation evaluates the slope at a single mean-input vector. Nonlinearity makes them generally different. Use a finite zero-to-one contrast for an indicator, with a clear reference population. Neither fitted probability comparison is automatically causal.

### 34. A finite probability change can differ from a local approximation

> **Previous**  Averaging individual slopes preserves the observed mix of applicants.  
> **Next**  How should we compare a predictor that switches from zero to one?  

In Week 7 we saw that a local slope can miss the change along a curve. Compare payment ratios of 30% and 40%. How does subtracting the two probabilities differ from using the average local slope?

For a continuous ratio increase of 0.10, multiplying a derivative by 0.10 is a local approximation. In an S-shaped model the slope changes along that movement. Calculating fitted probabilities at both endpoints gives the exact contrast within the fitted model.

This is the same distinction used for logs and quadratic regressions earlier in the course. A policy-sized contrast should follow the change decision-makers actually contemplate. The exactness concerns the fitted function, not a guarantee that the contrast is causal or that all its parameters are known without uncertainty.

**Practice:** Compare the probit average local slope times 0.10 with the exact rise from 0.30 to 0.40. Why might the results differ?

**Explanation:** The shortcut gives about 5.67 percentage points. The exact contrast is 6.08. The average slope uses all observed applicants, and the slope varies along the chosen interval.

### 35. How do we measure an indicator’s probability effect?

> **Previous**  The slope can change along the curve, so one local slope may miss the full change.  
> **Next**  How do we know whether predicted probabilities work on new applications?  

Hold the same applicant characteristics fixed. Switching an indicator from zero to one moves the logit index from \(-1\) to 0.

Calculate both probabilities. Subtract in the stated direction.

Why avoid interpreting a derivative as the exact effect here?

**Solution**

The difference is \(0.500-0.269=0.231\), or 23.1 percentage points. The only observed settings are zero and one, so compare the two complete predictions.

### 36. Prediction performance needs more than a significance test

> **Previous**  Subtract the two predicted probabilities with the other inputs held fixed.  
> **Next**  Can a rule be 90% accurate and still miss every denial?  

If 100 new applicants each have a predicted risk near 20%, how many denials would you expect? Check whether the observed frequencies agree with the forecasts across groups.

Prediction asks how well the fitted probabilities describe new outcomes. Calibration means that events occur at roughly the predicted frequency among comparable cases assigned similar probabilities. For example, among 100 applications assigned a probability near 0.20, we would expect roughly 20 denials over repeated comparable sets, allowing sampling variation.

Classification uses a threshold to turn a probability into a yes or no prediction. Consider a hundred cases with five denials. Predicting approval for everyone misses all five. Now flag ten cases, including four actual denials. We miss one denial and raise six false alarms. Accuracy falls to ninety-three percent, yet we find four denials. Which error matters more for this decision? Assess both costs on new data. Good prediction alone cannot establish a causal effect.

Calibration: observed event frequencies agree with predicted probabilities.

Classification: threshold probabilities to make event/non-event decisions.

Assess new-data performance and the costs of different errors.

### 37. Can accuracy hide a useless rule?

> **Previous**  Calibration checks event rates, while classification uses a decision threshold.  
> **Next**  What if 15 of 50 applicants with a predicted risk of 20% are denied?  

Try a new sample with ten denials among 100 applications, twice the denial share in the animation. An analyst predicts approval for everyone.

Compute the percentage correctly classified and the share of denials detected.

What additional check would you request for predicted probabilities?

**Solution**

Accuracy is 90 percent and no denials are detected. Check calibration by comparing predicted and observed frequencies on held-out applicants in relevant risk groups.

### 38. How should a probability forecast be checked?

> **Previous**  A rule that always predicts approval can look accurate when denials are rare.  
> **Next**  Can a good prediction tell us what changing a borrower’s burden would do?  

Now check calibration on 50 applications left out of the fit. The predicted denial probabilities average 0.20. Fifteen applications are denied.

Calculate the observed proportion and its difference from 0.20.

Does that single difference establish systematic underprediction?

**Solution**

The observed proportion is 0.30, ten points above the prediction. Sampling variation matters in a group of 50. Examine uncertainty and repeat the comparison across groups and periods.

### 39. A fitted denial gap is not automatically a treatment effect

> **Previous**  A ten-point gap in one small group could reflect sampling variation.  
> **Next**  What path might open if we study only people who applied?  

A well-calibrated model can still miss a cause of denial. Who applied for a mortgage, and what could affect both applying and receiving a denial?

An adjusted probability difference can still reflect unmeasured characteristics, selection into applications or aspects of the decision process outside the model. Choosing logit instead of OLS addresses the mean function's shape, not the exogeneity of a regressor.

If the research question is causal, specify the intervention and identify a credible comparison. If the aim is descriptive or predictive, state that purpose and assess the model accordingly. This lets the same data support useful work without presenting one statistical functional form as a general solution to identification.

The selection node S means applying for a mortgage. Every observed application has S equal to one. In this possible graph, payment burden and unmeasured financial readiness both affect applying, while readiness also affects denial. Selecting applicants can open the shared-consequence route. Predicting denial within the observed applicant population is still a meaningful task. A causal burden effect or a claim about all potential borrowers needs additional selection and identification arguments.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=15&mode=class&page=39&v=9f05888e8466). Try an available control and trace which routes open or close.

### 40. DAG practice: selected applicants and prediction

> **Previous**  The lender observes applicants, who may differ from other households.  
> **Next**  Why can prediction among applicants still be useful after selection?  

What must happen before a household appears in the mortgage application data?

All observed records are mortgage applicants. In the diagram, payment burden and unmeasured readiness affect applying, while readiness also affects denial. Trace the route opened by selecting applicants. Does this make within-applicant prediction meaningless, or does it change the causal claim that needs defending?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=15&mode=class&page=40&v=9f05888e8466). Try an available control and trace which routes open or close.

[Practice Q15.5](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=15&q=15.5)

**Practice:** All observed records are mortgage applicants. In the diagram, payment burden and unmeasured readiness affect applying, while readiness also affects denial. Trace the route opened by selecting applicants. Does this make within-applicant prediction meaningless, or does it change the causal claim that needs defending?

### 41. DAG practice: selected applicants and prediction: explanation

> **Previous**  Payment burden and financial readiness can both influence the decision to apply.  
> **Next**  Does a rise from 35% to 45% payment burden raise denial risk by at least ten points?  

The sample of applicants can differ systematically from the population of households.

Trace the arrows into S, the decision to apply. Both payment burden and financial readiness influence that decision. Application is a collider. We only observe applicants, so we condition on that collider. This opens a path from payment burden through application to readiness and on to denial. We can still predict denial among applicants. A causal claim about payment burden needs a way to address selection. Switching to a logit or probit curve leaves that path open.

Selecting on application opens \(X\rightarrow S\leftarrow U\rightarrow Y\), because application is a common consequence of burden and readiness. A causal comparison of burden can then mix its relationship with the outcome and selection through readiness. Predicting denial conditional on burden within the observed applicant population remains a legitimate descriptive task. A causal change in burden, or a conclusion about all potential borrowers, requires a clear target and additional identification and selection assumptions. A bounded logit or probit function does not itself close the path.

### 42. Write a compact applied research memo

> **Previous**  A useful prediction among applicants can leave the causal question unresolved.  
> **Next**  Does adding a squared term change the prediction from 30% to 40%?  

A lender claims that moving the payment ratio from 35% to 45% raises denial by at least ten percentage points. Choose your model before opening the worked example. Which applicants make this comparison credible?

An analyst says that raising a borrower's payment ratio from thirty five to forty five percent will increase the probability of denial by at least ten percentage points. Would you sign that statement?

Choose a probability model and justify it before opening the worked solution. Check the applications near both ratios. Estimate the difference and a ninety five percent interval. The two predictions share fitted coefficients, so account for their covariance.

Use four sentences. State the comparison, defend your model, report the change with its interval and advise the analyst. Distinguish a prediction among applicants from a causal claim about one borrower. Keep your commands and log.

Define the population and the contrast. Choose a probability model and defend one assumption.

Check support near both endpoints. Estimate the change and a 95% interval using the covariance of the two predictions.

Write four sentences. Address the threshold and distinguish a fitted association from a causal effect.

[Practice Q15.4](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=15&q=15.4)

**Practice:** Would a move from 35% to 45% payment burden raise denial by at least ten percentage points? Make your choice before opening the comparison. Save the commands and log.

**Explanation:** In Q15.4 the fitted logit difference is 7.84 percentage points with an approximate robust 95% interval from 4.66 to 11.03. It includes gains below 10. These applicants do not establish a causal change for one borrower.

### 43. Compare probabilities on one common scale

> **Previous**  The lender’s claim requires a comparison at two stated ratios and an interval.  
> **Next**  How different is the quadratic probit prediction on the same applications?  

For a separate comparison, return to 30% and 40%. Fit probit and logit on the same applicants. After each fit, run margins, at(pir=(.3 .4 .5)) and compare the first two predictions.

Return to the original comparison. The payment ratio rises from thirty percent to forty percent. Fit probit and logit on the same applications. Use the margins command after each fit.

Within each model, subtract the predicted probability at thirty percent from the prediction at forty percent. Report both changes in percentage points. Why would comparing the two index coefficients be misleading?

Now add the square of the payment ratio to the probit model. Use the factor variable notation on the slide. This lets the margins command update the square when you change the ratio. Recalculate the probability difference. Save your commands and your log.

[Practice Q15.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=15&q=15.1)

**Practice:** Add a squared term with probit deny c.pir##c.pir so margins updates both terms. Recalculate the 0.30-to-0.40 probability change. Compare it with the original fit. Keep the commands, log, output, and interpretation.

### 44. Compare probabilities on one common scale: explanation

> **Previous**  Both payment burden and its square must change when we compare the endpoints.  
> **Next**  Can these predictions extend to households that decided against applying?  

\(2.968(0.10)=0.2968\) is the change in the probit index. To get the probability change, apply \(\Phi\) at both endpoints.

When the payment ratio rises from thirty to forty percent, probit predicts an increase of six point zero eight percentage points in denial probability. Logit gives six point three six. This is a comparison of fitted probabilities. It cannot tell us what a lender would do if we changed an applicant's payment burden.

Now add squared payment burden to the probit index. Recalculate both the input and its square at each endpoint. The difference falls slightly to about five point nine eight percentage points. The local slope also changes because the squared term moves with the input.

Same 2,380 applicants. Probit rises 6.0815 percentage points and logit 6.3581 points.

For probit \(z=a+bx+cx^2\), the local probability slope is \(\phi(z)(b+2cx)\).

Recompute both terms at both endpoints. The quadratic probit change is 5.9786 percentage points.

### 45. Which people are outside the data?

> **Previous**  Adding the square moves the fitted increase from 6.08 to 5.98 percentage points.  
> **Next**  How should we choose a method for a new empirical question?  

The file records decisions only for applicants. A lender wants to predict denial for everyone who considered applying.

Draw a story in which both expected denial and financial resources affect the decision to apply.

What can the fitted probabilities describe directly?

**Solution**

They describe observed applicants under the fitted model. People who stayed away may differ on unmeasured factors. Evidence about non-applicants and their selection would be needed to extend the claim.

### 46. Choose the method that addresses the empirical problem

> **Previous**  People who never apply may differ from those whose decisions we observe.  
> **Practice**  What comparison would you defend, and what assumption does it need?  

Return to the first district question. Predicting tomorrow’s score, estimating a hiring effect and measuring uncertainty each require a different argument. Which evidence would you ask the ministry for now?

Multiple regression accounts for stated observed differences. Fixed effects remove stable unit components. IV uses instrument-induced variation under additional assumptions. Dynamic models represent dated adjustment, and robust, HAC or clustered covariance methods address specified uncertainty structures. Logit and probit provide bounded probability functions.

These roles can be combined, but none is a universal stamp of credibility. Begin each new application with the comparison and the threat it faces. Then choose and justify the smallest set of methods that makes the result meaningful, reproducible and honest about what remains unresolved.

Regression adjusts for observed differences. Fixed effects can remove stable unit differences. An instrument needs its own causal argument.

Logit and probit keep fitted probabilities in range. Match the standard errors to how observations are related.

**Practice:** A ministry has a precise score prediction for each district. Can it rank districts by the gain from hiring one teacher? What comparison would you request?

**Explanation:** A high predicted score can coexist with a small gain. Specify the same district with and without the extra teacher. Seek a credible source of assignment, such as a lottery of funded positions, and explain what effect that assignment can identify.

## Appendix

Further examples, practice and technical derivations for study after class.

### 47. A latent-variable representation fixes an otherwise arbitrary scale

> **In class**  The method must address the specific threat to the comparison we want.  
> **Next**  How does each observed decision enter the log likelihood?  

Latent means unobserved. A weighted sum of inputs \(x^\prime\beta\) plus a shock \(e\) gives a hidden score \(Y^\star\). We see only whether it is positive. Here \(\pi\) is the mathematical constant, about 3.14.

A latent variable is an unobserved continuous quantity used to describe the binary decision. Write Y star as x prime beta plus e, and record Y equal to one when Y star is positive. Multiplying the entire latent equation by a positive constant leaves that observed decision unchanged, so its absolute scale cannot be recovered from the binary outcome alone.

Probit fixes the latent error to a standard normal distribution with variance one. Standard logit fixes a logistic distribution, with variance pi squared divided by three. Here pi is the mathematical constant, about 3.14159, rather than the inflation variable used in the earlier application. Their coefficients therefore use different index scales. A mechanical coefficient conversion is only a rough comparison, not an identity or a test that the models agree. Compare fitted probabilities and stated probability contrasts on the same observed sample.

\(\begin{aligned}Y^\star&=x^\prime\beta+e\\[2pt]Y&=\mathbf{1}\{Y^\star>0\}\end{aligned}\)

Probit error
\(e\sim N(0,1)\)

Standard logistic error
\(\operatorname{Var}(e)=\dfrac{\pi^2}{3}\)

Positive rescaling of the whole latent equation leaves the binary decision unchanged.

### 48. The Bernoulli log-likelihood makes the fitting criterion explicit

> **Previous**  A positive rescaling preserves the sign of the hidden score.  
> **Next**  Does it matter whether we average inputs or probability slopes first?  

\(\beta\) is the list of coefficients called \(\theta\) earlier. \(G\) converts each fitted index to a probability.

Let p i of beta be the probability of denial for applicant i. The response function applies the index built from the applicant's inputs and the coefficient list beta. The outcome is either one for denial or zero for approval. This is a Bernoulli outcome.

The exponents select the observed event. With Y equal to one, the first term remains and the other term is raised to zero, so this applicant contributes p i. With Y equal to zero, the contribution is one minus p i. Under conditional independence, multiply the contributions across applicants.

Taking logs turns that product into a sum. The log increases with the product, so either criterion selects the same coefficients. An optimization routine can use the gradient, the list of slopes of the objective with respect to the coefficients, to find a maximum. The familiar large-sample inference needs a correctly specified probability model, suitable sampling and enough information about the coefficients near the target.

\(p_i(\beta)=G(x_i\prime\beta)\), \(Y_i\in\{0,1\}\).

\(L(\beta)=\prod_i p_i(\beta)^{Y_i}[1-p_i(\beta)]^{1-Y_i}\).

\(\ell(\beta)=\sum_i\{Y_i\log p_i(\beta)+(1-Y_i)\log[1-p_i(\beta)]\}\).

### 49. Average marginal effect

> **Previous**  Use the log of the predicted chance of the observed decision for each applicant.  
> **Next**  How should we average effects for a continuous input or an indicator?  

Decide what to average first, the inputs or the individual slopes.

Distinguish an average marginal effect from the marginal effect evaluated at the mean covariate vector.

Evaluate each applicant’s local slope before averaging. Compare this order with evaluating one slope at averaged covariates.

**Practice:** Distinguish an average marginal effect from the marginal effect evaluated at the mean covariate vector.

### 50. Average marginal effect: explanation

> **Previous**  The two calculations summarize different points on a nonlinear curve.  
> **Practice**  What comparison would you defend, and what assumption does it need?  

For a nonlinear model the order of these two operations matters.

The AME computes an effect at each observation's covariates and averages those effects. The effect at means computes one effect at the vector of average covariates. In nonlinear models the two generally differ, and the average vector can describe no actual person.

Continuous predictor: calculate the fitted probability slope for each applicant, then average.

At means: evaluate one slope at the sample averages of the applicant characteristics.

Indicator: average the fitted probability differences from changing zero to one.

## Worked example · How large is the approval gap?

**Class slide 34**  Switch from denial to approval. Keep the order of the two profiles fixed when taking the difference.

This new example counts approvals. A fitted model predicts probabilities of 0.20 and 0.30 for two applicant profiles, holding the other inputs fixed.

Would you report a ten percent increase?

A new example now counts approvals. With a hundred similar applicants, moving from twenty to thirty predicted approvals means ten percentage points, or a fifty percent increase relative to the starting rate.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=15&slide=15&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  How should we compare a predictor that switches from zero to one?
