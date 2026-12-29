# 15. Binary response: logit, probit and interpretation

Estimate a binary-outcome model and report effects on the probability scale.

## Core lesson

### 01. How should we model a mortgage decision probability?

Return to Week 7’s mortgage applicants. The index here is a weighted score. Maximum likelihood fits the model by asking which coefficients best explain the observed decisions.

Our outcome is mortgage denial, coded one for denial and zero otherwise. The earlier linear probability model treated its conditional mean as a linear function of payment burden and the chosen controls. We now use the same application to introduce logit and probit probability models.

Their fitted indexes pass through smooth curves that keep probabilities between zero and one. We will define the curves and the scales of their coefficients, explain maximum likelihood, and translate estimates into probability comparisons. Keeping the data and the prediction task fixed makes those differences easier to see.

Same mortgage application and zero-or-one outcome.

Compare probability models and interpretable contrasts on the same observations.

### 02. Build a probability from an unrestricted index

First compute the index. Then convert it to a predicted probability.

A linear index is the intercept plus the coefficient-weighted predictors. With one predictor, call it z equal to a plus b times X. The index can be any real number. To obtain a probability, pass it through an increasing S-shaped function that returns a value between zero and one.

For the logistic function, an index of zero gives probability one half, an index of minus two gives about 0.119 and an index of two gives about 0.881. The same index change does not produce a constant probability change along the curve. This is the key difference from the LPM. The next slide introduces the logistic and normal cumulative functions explicitly, so that their coefficients and probability contrasts have a defined meaning.

Index: \(z=a+bX\)

Logistic examples: \(z=-2,0,2\Rightarrow p\approx0.119,0.500,0.881\)

### 03. Logit and probit keep fitted probabilities in range

Increasing S-shaped functions convert the index into a probability.

A cumulative distribution function gives the probability that a reference variable is at or below a given value. Logit uses the logistic function, written capital Lambda. Plug the index z into the displayed formula to get a probability. Probit uses capital Phi. Find z on a standard normal curve and take the area to its left.

Follow the logit curve. At minus four, the probability is under two percent. At minus one, it rises to about twenty-seven percent. At zero, it reaches half. At two, it is about eighty-eight percent. At four, it is close to one, but still below it.

Both models give a probability of one half when the index is zero. At an index of one, logit gives about 0.731 and probit about 0.841. The same index can produce different probabilities. When you compare fitted models, use the same applicant inputs, then compare the resulting probabilities. The coefficients describe the index on its own scale.

Logit: \(p(X)=\Lambda(z)=1/(1+e^{-z})\)

Probit: \(p(X)=\Phi(z)\), area under a standard-normal curve left of \(z\)

Both models map the index \(z=a+bX\) to a probability strictly between zero and one.

### 04. A logit coefficient changes log odds

Translate it before discussing probabilities.

Start at a denial probability of 0.20. Its odds are the probability of denial divided by the probability of no denial. Divide 0.20 by 0.80 to get 0.25, or one to four.

Logit says the log of those odds equals the index. A one-unit increase in X adds b to the log odds. On the odds scale, that multiplies the starting odds by the exponential of b. To convert odds back to a probability, divide the odds by one plus the odds.

Use b equal to 0.5. At a starting probability of 0.20, the new probability is about 0.292. At a starting probability of 0.50, it is about 0.622. The same change in log odds produces different changes in probability. State the starting and ending input values when you report a fitted comparison.

Odds
\(\dfrac{p}{1-p}\)

At a 20% probability
\(\dfrac{0.20}{0.80}=0.25\)

Log odds
\(\log\!\left(\dfrac{p}{1-p}\right)=a+bX\)

When \(b=0.5\), increasing \(X\) by one moves a probability of \(0.20\) to \(0.292\) and a probability of \(0.50\) to \(0.622\).

### 05. Probit also uses an index coefficient

Its probability effect depends on the reference density.

In probit, a plus b times X determines a location on the standard-normal curve. Capital Phi is the cumulative area to that location. Lowercase phi is the density, the height of the bell curve there. A small index movement adds approximately its width times that local height to the cumulative probability.

The probability slope is therefore b times phi evaluated at the index. The partial-derivative symbol means a local change in probability per small X change, holding other predictors fixed. At an index of zero the density is about 0.399. Farther in either tail it is smaller. A coefficient times an X change moves the index, while the probability change also depends on the starting location. For a finite policy-sized contrast, compute both probabilities directly.

Probit: \(p=\Phi(a+bX)\)

Local slope: \(\partial p/\partial X=b\phi(a+bX)\)

\(\Phi(z)\) gives the area to the left of \(z\). The density \(\phi(z)\) gives the height at \(z\).

### 06. Compare two candidate models on observed events

Likelihood evaluates coefficient choices with the observed outcomes held fixed.

Two independent applications come in. The first is denied. The second is approved. Model A gives the first a denial probability of eight tenths. It gives the second a denial probability of two tenths, so the probability of approval is eight tenths. Multiply eight tenths by eight tenths. The probability of seeing both outcomes is sixty four hundredths. Under model B, each observed event has probability four tenths. Their product is only sixteen hundredths.

With the outcomes held fixed, this product is the likelihood as a function of the model's coefficient choices. The first candidate gives more support to the observed event pattern. Maximum likelihood chooses coefficients that maximize this support within the specified model. The product argument uses conditional independence of applications. Clustered or dependent data require corresponding modeling and inference care. We now write the same calculation for all applications.

Observed \((Y_1,Y_2)=(1,0)\)

Candidate A: \(0.8(1-0.2)=0.64\)

Candidate B: \(0.4(1-0.6)=0.16\)

### 07. Maximum likelihood chooses probabilities that support the observed events

\(L\) is the probability of the observed decisions as a function of the coefficients. Its logarithm is \(\ell\).

Let theta denote the list of coefficients and p i of theta the predicted denial probability for applicant i. A Bernoulli outcome is a single zero-or-one event. A denial contributes its predicted probability p i, and an approval contributes one minus p i. The exponents in the formula select one of these contributions.

Suppose three independent applications have the same denial probability. We observe two denials and one approval. Try a probability of one fifth. Raising it to one half makes this sequence more likely. At two thirds, the likelihood peaks. At nine tenths, the approval becomes so unlikely that the product falls.

Given the observed inputs, assume the applications are independent. The capital product symbol multiplies their probabilities, as in the two-applicant example. This product is the likelihood as a function of the coefficients. Taking logs changes the product to a sum. The logarithm is increasing, so the coefficient values that maximize the sum also maximize the product. With the fit in hand, we return to the probability scale for the comparisons we want to report.

\(L(\theta)=\prod_i p_i(\theta)^{Y_i}[1-p_i(\theta)]^{1-Y_i}\)

\(\ell(\theta)=\sum_i\{Y_i\log p_i+(1-Y_i)\log(1-p_i)\}\)

\(\theta\) collects the coefficients. The product sign \(\prod\) means multiply and the sum sign \(\sum\) means add.

### 08. Compare the actual fitted probit and logit scales

Here pir is payment divided by income. Stata’s \(z\) column divides each estimate by its robust standard error to test zero. It is separate from the prediction index.

Find the payment-burden coefficient in each fit. It is 2.968 in probit and 5.884 in logit. These numbers multiply the input in different indexes. The functions then turn the indexes into probabilities at different rates.

To compare the fits, hold the input values and sample fixed. Predict denial probabilities at the same payment burdens under both models. If you want a change, subtract the two probabilities within each model first. The next slide reports predictions at stated input values so we can compare on one scale.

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

### 09. Predict probabilities at meaningful ratio values

Read each model’s probability at 0.30 and 0.40. Subtract within the model, then multiply by 100.

Compare the same applicants and the same two payment burdens. At zero point three zero the probit denial probability is about nine point six percent. At zero point four zero it is about fifteen point seven percent. Use unrounded predictions. The change is six point zero eight percentage points.

Now read the logit predictions. The change is six point three six percentage points. Logit predicts a slightly larger increase here. The raw index slopes could not tell us that. For uncertainty about either change, use the covariance between its two predictions.

Probit \(100(0.1569683-0.0961532)\approx6.08\) percentage points.

Logit \(100(0.1578074-0.0942269)\approx6.36\) percentage points.

[Compare two curves](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=15&slide=9&v=a58ec2690004). Start at a payment ratio of 0.30. Compare changes within each model.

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

### 10. A marginal effect is a local probability slope

Hold the other inputs fixed. Is the change a small movement along a curve or a switch from zero to one?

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

### 11. An average marginal effect averages individual slopes

Stata reports 0.5665 for the mortgage probit. The two-person logit calculation below is a separate example.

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

### 12. A partial effect at average inputs is a different object

Average partial effect (APE) means average the slopes. Partial effect at the average (PEA) means average the inputs first.

Call applicant i's fitted index z. Capital G converts the index into a probability. Lowercase g measures how steep that curve is at the index. Suppose a continuous predictor enters the index once, with coefficient b and no interactions. To get the probability slope, multiply b by the slope of the curve at that applicant's index.

The average partial effect calculates that slope for each applicant and then averages the slopes. It is also called the average marginal effect. The partial effect at the average reverses the order. Average each input first. Use those average inputs to form one index and evaluate the slope there. The curve is nonlinear, so the two calculations can give different values.

For an indicator, compute the difference between the two fitted probabilities at one and at zero with the other inputs fixed. Then average those differences if the question concerns the average contrast for the observed applicants.

For a continuous input entering index \(z_i\) once and linearly, \(g(z_i)\) is the response curve’s slope.

\(APE_j=AME_j=n^{-1}\sum_i g(z_i)b_j\).

\(PEA_j=g(z_{\mathrm{mean}})b_j\), where \(z_{\mathrm{mean}}\) uses the average inputs.

For an indicator, compare the fitted probabilities at zero and one.

### 13. A finite probability change can differ from a local approximation

The previous example averaged slopes. For a move from 0.30 to 0.40, predict at each endpoint and subtract.

For a continuous ratio increase of 0.10, multiplying a derivative by 0.10 is a local approximation. In an S-shaped model the slope changes along that movement. Calculating fitted probabilities at both endpoints gives the exact contrast within the fitted model.

This is the same distinction used for logs and quadratic regressions earlier in the course. A policy-sized contrast should follow the change decision-makers actually contemplate. The exactness concerns the fitted function, not a guarantee that the contrast is causal or that all its parameters are known without uncertainty.

### 14. Prediction performance needs more than a significance test

Check the probability model against its task.

Prediction asks how well the fitted probabilities describe new outcomes. Calibration means that events occur at roughly the predicted frequency among comparable cases assigned similar probabilities. For example, among 100 applications assigned a probability near 0.20, we would expect roughly 20 denials over repeated comparable sets, allowing sampling variation.

Classification uses a threshold to turn a probability into a yes or no prediction. Consider a hundred cases with five denials. Predicting approval for everyone misses all five. Now flag ten cases, including four actual denials. We miss one denial and raise six false alarms. Accuracy falls to ninety-three percent, yet we find four denials. Which error matters more for this decision? Assess both costs on new data. Good prediction alone cannot establish a causal effect.

Calibration: observed event frequencies agree with predicted probabilities.

Classification: threshold probabilities to make event/non-event decisions.

Assess new-data performance and the costs of different errors.

### 15. A fitted denial gap is not automatically a treatment effect

Selection and omitted applicant characteristics can remain.

An adjusted probability difference can still reflect unmeasured characteristics, selection into applications or aspects of the decision process outside the model. Choosing logit instead of OLS addresses the mean function's shape, not the exogeneity of a regressor.

If the research question is causal, specify the intervention and identify a credible comparison. If the aim is descriptive or predictive, state that purpose and assess the model accordingly. This lets the same data support useful work without presenting one statistical functional form as a general solution to identification.

The selection node S means applying for a mortgage. Every observed application has S equal to one. In this possible graph, payment burden and unmeasured financial readiness both affect applying, while readiness also affects denial. Selecting applicants can open the shared-consequence route. Predicting denial within the observed applicant population is still a meaningful task. A causal burden effect or a claim about all potential borrowers needs additional selection and identification arguments.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=15&slide=15&v=a58ec2690004). Try an available control and trace which routes open or close.

### 16. Write a compact applied research memo

An analyst wants to make a claim about an individual borrower. What can the applicant data support?

An analyst says that raising a borrower's payment ratio from thirty five to forty five percent will increase the probability of denial by at least ten percentage points. Would you sign that statement?

Choose a probability model and justify it before opening the worked solution. Check the applications near both ratios. Estimate the difference and a ninety five percent interval. The two predictions share fitted coefficients, so account for their covariance.

Use four sentences. State the comparison, defend your model, report the change with its interval and advise the analyst. Distinguish a prediction among applicants from a causal claim about one borrower. Keep your commands and log.

Define the population and the contrast. Choose a probability model and defend one assumption.

Check support near both endpoints. Estimate the change and a 95% interval using the covariance of the two predictions.

Write four sentences. Address the threshold and distinguish a fitted association from a causal effect.

[Practice Q15.4](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=15&q=15.4)

**Practice:** Would a move from 35% to 45% payment burden raise denial by at least ten percentage points? Make your choice before opening the comparison. Save the commands and log.

### 17. Compare probabilities on one common scale

Compare fitted probabilities for the same applicants before and after adding curvature.

Return to the original comparison. The payment ratio rises from thirty percent to forty percent. Fit probit and logit on the same applications. Use the margins command after each fit.

Within each model, subtract the predicted probability at thirty percent from the prediction at forty percent. Report both changes in percentage points. Why would comparing the two index coefficients be misleading?

Now add the square of the payment ratio to the probit model. Use the factor variable notation on the slide. This lets the margins command update the square when you change the ratio. Recalculate the probability difference. Save your commands and your log.

[Practice Q15.1](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=15&q=15.1)

**Practice:** Use probit deny c.pir##c.pir for the quadratic so margins changes both terms. Run margins, at(pir=(.3 .4 .5)) after each fit. Compare the two probability changes from 0.30 to 0.40. Add squared payment burden to the probit index. Recalculate the 0.30-to-0.40 fitted probability difference on the same observations and compare it with the original fit. Keep your commands, log, output and interpretation.

### 18. Compare probabilities on one common scale: explanation

\(2.968(0.10)=0.2968\) is the change in the probit index. To get the probability change, apply \(\Phi\) at both endpoints.

When the payment ratio rises from thirty to forty percent, probit predicts an increase of six point zero eight percentage points in denial probability. Logit gives six point three six. This is a comparison of fitted probabilities. It cannot tell us what a lender would do if we changed an applicant's payment burden.

Now add squared payment burden to the probit index. Recalculate both the input and its square at each endpoint. The difference falls slightly to about five point nine eight percentage points. The local slope also changes because the squared term moves with the input.

Same 2,380 applicants. Probit rises 6.0815 percentage points and logit 6.3581 points.

For probit \(z=a+bx+cx^2\), the local probability slope is \(\phi(z)(b+2cx)\).

Recompute both terms at both endpoints. The quadratic probit change is 5.9786 percentage points.

### 19. Choose the method that addresses the empirical problem

A technical tool is useful when its role is explicit.

Multiple regression accounts for stated observed differences. Fixed effects remove stable unit components. IV uses instrument-induced variation under additional assumptions. Dynamic models represent dated adjustment, and robust, HAC or clustered covariance methods address specified uncertainty structures. Logit and probit provide bounded probability functions.

These roles can be combined, but none is a universal stamp of credibility. Begin each new application with the comparison and the threat it faces. Then choose and justify the smallest set of methods that makes the result meaningful, reproducible and honest about what remains unresolved.

Multiple regression accounts for stated observed differences.

These roles can be combined, but none is a universal stamp of credibility.

## Appendix

Further examples, practice and technical derivations for study after the core lesson.

### 20. Logit coefficient

Would the same change in log odds have the same probability effect at every starting point?

In a logit model, the coefficient is one half. A student says that a one unit increase in the predictor raises the probability by fifty percentage points. What is wrong with that interpretation?

Name the coefficient’s index scale. Use the two starting-probability examples to explain why no single probability increase follows from the coefficient alone.

**Practice:** Why is a logit coefficient of 0.5 not a 50-percentage-point increase in probability?

### 21. Logit coefficient: explanation

Translate the coefficient into predicted probabilities for a stated comparison.

It is a change in the log odds per unit of the regressor, conditional on the specification. The probability change depends on the starting index and other covariates. Report an explicit prediction contrast or marginal effect, meaning a local probability slope, to discuss probabilities.

It is a change in the log odds per unit of the regressor, conditional on the specification. The probability change depends on the starting index and other covariates. Report an explicit prediction contrast or marginal effect, meaning a local probability slope, to discuss probabilities.

### 22. A latent-variable representation fixes an otherwise arbitrary scale

Only the sign of the unobserved index is observed.

A latent variable is an unobserved continuous quantity used to describe the binary decision. Write Y star as x prime beta plus e, and record Y equal to one when Y star is positive. Multiplying the entire latent equation by a positive constant leaves that observed decision unchanged, so its absolute scale cannot be recovered from the binary outcome alone.

Probit fixes the latent error to a standard normal distribution with variance one. Standard logit fixes a logistic distribution, with variance pi squared divided by three. Here pi is the mathematical constant, about 3.14159, rather than the inflation variable used in the earlier application. Their coefficients therefore use different index scales. A mechanical coefficient conversion is only a rough comparison, not an identity or a test that the models agree. Compare fitted probabilities and stated probability contrasts on the same observed sample.

\(\begin{aligned}Y^\star&=x^\prime\beta+e\\[2pt]Y&=\mathbf{1}\{Y^\star>0\}\end{aligned}\)

Probit error
\(e\sim N(0,1)\)

Standard logistic error
\(\operatorname{Var}(e)=\dfrac{\pi^2}{3}\)

Positive rescaling of the whole latent equation leaves the binary decision unchanged.

### 23. The Bernoulli log-likelihood makes the fitting criterion explicit

\(\beta\) is the list of coefficients called \(\theta\) earlier. \(G\) converts each fitted index to a probability.

Let p i of beta be the probability of denial for applicant i. The response function applies the index built from the applicant's inputs and the coefficient list beta. The outcome is either one for denial or zero for approval. This is a Bernoulli outcome.

The exponents select the observed event. With Y equal to one, the first term remains and the other term is raised to zero, so this applicant contributes p i. With Y equal to zero, the contribution is one minus p i. Under conditional independence, multiply the contributions across applicants.

Taking logs turns that product into a sum. The log increases with the product, so either criterion selects the same coefficients. An optimisation routine can use the gradient, the list of slopes of the objective with respect to the coefficients, to find a maximum. The familiar large-sample inference needs a correctly specified probability model, suitable sampling and enough information about the coefficients near the target.

\(p_i(\beta)=G(x_i\prime\beta)\), \(Y_i\in\{0,1\}\).

\(L(\beta)=\prod_i p_i(\beta)^{Y_i}[1-p_i(\beta)]^{1-Y_i}\).

\(\ell(\beta)=\sum_i\{Y_i\log p_i(\beta)+(1-Y_i)\log[1-p_i(\beta)]\}\).

### 24. Distinguish an average slope from a slope at average inputs

In Stata, dydx(pir) requests a probability slope for payment burden. The atmeans option first sets inputs to their sample averages.

Look at the margins command for the mortgage model. The derivative option asks for the slope with respect to the payment to income ratio. Which slopes does Stata average? What changes when you add the option called at means? Explain how you would handle an indicator instead.

**Practice:** For the mortgage probit model, explain what margins, dydx(pir) averages and what adding atmeans changes. Which reported quantity uses the observed covariate distribution? How should an indicator regressor be handled?

### 25. Distinguish an average slope from a slope at average inputs: explanation

Averaging slopes across applicants differs from evaluating a single slope at average inputs.

The average marginal effect averages the model’s input-specific local slopes over the observed applications. An atmeans calculation evaluates the slope at a single mean-input vector. Nonlinearity makes them generally different. Use a finite zero-to-one contrast for an indicator, with a clear reference population. Neither fitted probability comparison is automatically causal.

The average marginal effect averages the model’s input-specific local slopes over the observed applications. An atmeans calculation evaluates the slope at a single mean-input vector. Nonlinearity makes them generally different. Use a finite zero-to-one contrast for an indicator, with a clear reference population. Neither fitted probability comparison is automatically causal.

### 26. Average marginal effect

Decide what to average first, the inputs or the individual slopes.

Distinguish an average marginal effect from the marginal effect evaluated at the mean covariate vector.

Evaluate each applicant’s local slope before averaging. Compare this order with evaluating one slope at averaged covariates.

**Practice:** Distinguish an average marginal effect from the marginal effect evaluated at the mean covariate vector.

### 27. Average marginal effect: explanation

For a nonlinear model the order of these two operations matters.

The AME computes an effect at each observation's covariates and averages those effects. The effect at means computes one effect at the vector of average covariates. In nonlinear models the two generally differ, and the average vector can describe no actual person.

Continuous predictor: calculate the fitted probability slope for each applicant, then average.

At means: evaluate one slope at the sample averages of the applicant characteristics.

Indicator: average the fitted probability differences from changing zero to one.

### 28. DAG practice: selected applicants and prediction

What must happen before a household appears in the mortgage application data?

All observed records are mortgage applicants. In the diagram, payment burden and unmeasured readiness affect applying, while readiness also affects denial. Trace the route opened by selecting applicants. Does this make within-applicant prediction meaningless, or does it change the causal claim that needs defending?

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=15&slide=28&v=a58ec2690004). Try an available control and trace which routes open or close.

**Practice:** All observed records are mortgage applicants. In the diagram, payment burden and unmeasured readiness affect applying, while readiness also affects denial. Trace the route opened by selecting applicants. Does this make within-applicant prediction meaningless, or does it change the causal claim that needs defending?

### 29. DAG practice: selected applicants and prediction: explanation

The sample of applicants can differ systematically from the population of households.

Trace the arrows into S, the decision to apply. Both payment burden and financial readiness influence that decision. Application is a collider. We only observe applicants, so we condition on that collider. This opens a path from payment burden through application to readiness and on to denial. We can still predict denial among applicants. A causal claim about payment burden needs a way to address selection. Switching to a logit or probit curve leaves that path open.

Selecting on application opens \(X\rightarrow S\leftarrow U\rightarrow Y\), because application is a common consequence of burden and readiness. A causal comparison of burden can then mix its relationship with the outcome and selection through readiness. Predicting denial conditional on burden within the observed applicant population remains a legitimate descriptive task. A causal change in burden, or a conclusion about all potential borrowers, requires a clear target and additional identification and selection assumptions. A bounded logit or probit function does not itself close the path.

## Worked example · How large is the approval gap?

This new example counts approvals. A fitted model predicts probabilities of 0.20 and 0.30 for two applicant profiles, holding the other inputs fixed.

Would you report a ten percent increase?

A new example now counts approvals. With a hundred similar applicants, moving from twenty to thirty predicted approvals means ten percentage points, or a fifty percent increase relative to the starting rate.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=15&slide=13&v=a58ec2690004&study=0d990f4ed824#example)
