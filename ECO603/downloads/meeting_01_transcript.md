# 01. Economic questions, data and causal reasoning

Turn an economic question into a comparison that the data might support.

## Core lesson

### 01. Do smaller classes improve learning?

Compare districts. Then ask what else differs.

Suppose an education ministry can hire more teachers. Would that improve learning? We want to compare the scores the same district would get with and without the extra teachers. That is a causal question because it asks what would change under a policy.

Each dot is one California school district, a local group of public schools. Read its students per teacher on the horizontal axis and its average test score on the vertical axis. A ratio of twenty means twenty students per teacher across the district. Individual classroom sizes can vary.

Predict what the dots will show, then select Next step to reveal the fitted line. It summarises how scores and staffing vary together in these data. This observed relationship is called an association. The line's slope tells us how its height changes when we move one unit to the right. To use that slope for the hiring decision, we first need to understand who is being compared.

**Practice:** Do you expect the line to slope upward or downward? Name one other district characteristic that could help explain the pattern.

**Explanation:** A downward slope is plausible: districts with more students per teacher may have lower scores. Family resources could also matter. For example, districts serving richer families may have both more teachers and higher scores. The graph lets us check the observed pattern. It does not yet isolate the effect of hiring teachers.

### 02. Which question are we answering?

The same data can describe a pattern, predict an outcome or help study a policy effect.

The ministry's question concerns a policy change, but the graph compares districts as they are. To see why this matters, separate three tasks we can do with data. Description reports the pattern we observe: districts with lower student–teacher ratios tend to have higher scores. Prediction uses information about a district to estimate a score we have not yet observed. Causal analysis asks what would happen if we changed staffing.

A useful prediction does not always answer the causal question. For example, average family income may help predict district scores and identify where extra learning support may be needed. To choose a staffing policy, we need a further piece of information: how scores would change when the number of teachers changes. A prediction of existing differences does not by itself provide that answer.

The outcome is the measure we want to explain or predict, here a test score. Throughout the course, a variable means a characteristic that can take different values, such as income, staffing or test score. Before choosing a statistical method, state what you want to learn about those variables. For this study, the description is a starting point. The final goal is to learn what hiring teachers would do to learning, and whether that gain would justify the cost.

Description: how do observed districts differ?

Prediction: how well can we forecast a new outcome?

Causation: what changes when the policy changes?

### 03. Define the observation before the equation

Each observation represents one district. Define the variables and their units.

Before writing an equation, decide what one row in the dataset represents. This is the unit of observation. Here it is a school district. We have 420 observations, so we write n=420, where n is the number of observations. We do not have one observation for every student or every classroom.

Let i identify a district. Write \(Y_i\) for its average test score, measured in score points, and \(X_i\) for its student–teacher ratio. Y is the outcome: the variable we want to explain. X is an explanatory variable, also called a regressor or covariate: a variable used to explain differences in the outcome. The subscript i simply tells us which district's values we are using.

The population is the full set of units we want to understand. The sample is the set we observe. Our 420 districts form the observed sample, and we must decide which wider population, if any, they represent. This dataset is a cross section because it compares different districts for one study period. A time series follows a unit over time. A panel follows the same identifiable units repeatedly, such as these districts each year. These different structures will give us different comparisons later in the course.

\(i\): school district

\(Y_i\): average score, in points

\(X_i\): students per teacher

\(n=420\) districts

**Practice:** Would ten years of the same 420 districts form a panel? Would ten different districts observed each year necessarily do so?

**Explanation:** The first is a panel if district identities are tracked. The second may be repeated cross sections. The calendar alone does not create within-unit observations.

### 04. Different data structures support different comparisons

Identify the unit and whether the same units return over time.

A cross section records different units at a particular time, such as the school districts in our application. A time series records an ordered sequence for a unit or an aggregate. Pooled cross sections combine samples from different dates without requiring the same people or firms to return. A panel follows identified units across dates.

These distinctions determine what comparisons are possible. A panel can compare a district with itself, while repeated cross sections can compare population averages without observing each person's change. None of these labels guarantees random sampling. We must also explain how observations entered the file and which population they represent.

A cross section compares units at one date. A time series follows a variable across dates.

Pooled cross sections combine samples from different dates. A panel follows the same units over time.

Data structure and sampling design are separate questions.

### 05. Random sampling is a claim about how observations are drawn

Independence and a common distribution need a substantive argument.

A random variable is a quantity whose value is uncertain before we observe it. A probability is a chance, measured between zero and one. A probability distribution describes the possible values and their chances. A joint distribution describes combinations of variables: here, which score and staffing values occur together in a district. These population descriptions differ from the particular values in our observed file.

Independent observations do not provide information about one another's random outcomes under the sampling model. Identically distributed means that each observation follows the same joint distribution of the measured variables. The abbreviation iid combines independent and identically distributed. A random sample, in the convention used here, consists of independent draws from one population distribution.

Neighbouring districts may share shocks, and later observations in a time series can depend on earlier ones. A file restricted to large districts can also represent a different population from a file covering all districts. These cases need an explicit sampling argument. A large number of rows does not establish independence or population representativeness.

Random sample: \((Y_i,X_i)\), \(i=1,\ldots,n\), are independent draws from one joint distribution.

iid: independent and identically distributed.

A shared shock, such as a surprise funding cut affecting many districts, can make their scores move together.

### 06. Start with a rule for how the outcome is produced

\(C\) is a score for resources available before hiring. Higher values mean more prior support.

Imagine a district in which staffing and learning follow two simple rules. X is students per teacher. C is a prior support index, V is another staffing input, and U is another learning input. The staffing rule is X equals 22 minus C plus V. The score rule is Y equals 700 minus twice X plus five times C plus U. These are assumed teaching rules, not estimates from the California data.

Calling these structural equations means that we interpret them as mechanisms that continue to operate when another mechanism is changed. A complete model also describes the background inputs. For this illustration, take C, V and U as independent: learning one of them gives no information about the others. The same support index nevertheless affects both staffing and scores. For a district with C equal to two, V equal to two and U equal to three, the rules produce X equal to 22 and a score of 669.

Staffing: \(X=22-C+V\)

Learning: \(Y=700-2X+5C+U\)

\(C=2,V=2,U=3\Rightarrow X=22,Y=669\)

### 07. Define the intervention before its counterfactual

Change the staffing rule while keeping the learning mechanism fixed.

The district started with twenty-two students per teacher and scored 669 in our teaching model. Suppose it hires enough teachers to bring the ratio down to twenty, with enrollment and teacher characteristics held fixed.

Replace the staffing rule by setting X to twenty. Now use the score rule with the same background inputs. Substitute twenty for X and get 673. Compare those two scores. The change is four points for this district in this model.

A counterfactual is the outcome the same district would have under the specified alternative policy. Here we can calculate it because we stated how the score is produced. In real data we observe the outcome under the policy that occurred. Another district with a ratio of twenty may differ in background and support. Also specify how the policy reaches twenty. Hiring teachers and moving students could reach the same ratio while changing different parts of the score mechanism.

Intervene: replace the assignment rule by \(X=20\)

Alternative score: \(700-2(20)+5(2)+3=673\)

Same-district difference: \(673-669=4\) points

### 08. The comparison we want is partly missing

A policy effect compares potential outcomes under two staffing choices.

We can now name the two outcomes without leaving their meaning implicit. For district i, Y subscript i of 20 is its score under the teacher-hiring intervention that sets the ratio to 20. Y subscript i of 22 is its score under the corresponding ratio-22 intervention. These are potential outcomes. Their difference is this district's causal effect for the specified period and implementations. The teaching model made that difference calculable because we supplied all its rules and inputs.

Recall the two scores from our model. With twenty-two students per teacher, the score is six hundred and sixty-nine. Hiring brings the ratio to twenty and the score to six hundred and seventy-three. If the district hires, we see only the second score.

In real data, we observe one staffing implementation and its resulting score. The other potential outcome is missing. Consistency is the assumption linking the observed score to the potential outcome under the intervention actually received. It requires that the recorded policy match the defined implementation. If extra teachers are taken from a neighboring district, that spillover must also be represented rather than silently ignored. Comparing other districts can help estimate the missing comparison only with an argument about assignment and comparability. Random assignment allocates the specified policy by chance. Observational data record choices made by others.

Potential outcomes: \(Y_i(20),Y_i(22)\)

Causal contrast: \(Y_i(20)-Y_i(22)\)

A spillover occurs if hiring in one district also changes another district’s score.

### 09. Average effects require a population and an identification argument

\(Y(1)\) is the score at 20 students per teacher and \(Y(0)\) at 22. Read \(E\) as a population average, \(\mid\) as “given” and \(C\) as prior conditions.

One and zero now label policies. The first potential score refers to twenty students per teacher after hiring. The second refers to keeping twenty two. The policy indicator D equals one for hiring and zero otherwise. E means a population average. Read the vertical bar as given. The average treatment effect, or A T E, covers all target districts. The average treatment effect on the treated, or A T T, covers those that hired.

Try a new example. In one group every district gains two points. In another group of equal size every district gains six. Across all districts the gain is four. If only a quarter of hiring districts come from the first group, the average among those that hire is five. Which weights changed?

How can we learn those gains? Let C describe conditions before hiring. Overlap means both policies occur within each group. Conditional exchangeability means the policy is independent of the two potential scores given C. The independence symbol expresses this assumption.

Read the first equality. Under this assumption, the average potential score under hiring is the same for the whole group and for those who hired. Consistency means that a hiring district’s observed score equals its potential score under hiring. Apply the same reasoning to districts that kept the original ratio. Subtract the second average from the first.

Average those gaps over groups. E sub C uses each group's population share. For the treated average, use shares among hiring districts instead. Under these assumptions, we can express the causal effect using observable comparisons. We call this identification. Estimation uses sample data to put a number on that effect.

All districts  \(\mathrm{ATE}=E[Y(1)-Y(0)]\)

Hiring districts  \(\mathrm{ATT}=E[Y(1)-Y(0)\mid D=1]\)

Overlap  \(0<P(D=1\mid C)<1\)

Exchangeability  \((Y(1),Y(0))\perp D\mid C\)

\(E[Y(1)\mid C]=E[Y(1)\mid D=1,C]\)

Consistency \(Y=Y(D)\) gives \(E[Y(1)\mid D=1,C]=E[Y\mid D=1,C]\).

Average the gaps  \(\mathrm{ATE}=E_C[E(Y\mid D=1,C)-E(Y\mid D=0,C)]\).

[Change the target population](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=9&v=985e255fbd7d). Which districts count more in the average?

### 10. Read the data before fitting a line

Start with axes, units, range and unusual observations.

The counterfactual is missing, so our first step is to understand the observations we do have. This graph is a scatterplot: it places one dot at each district's pair of X and Y values. Moving right means more students per teacher. Moving up means a higher score. The vertical scale is in score points, not percentages.

Look at the dots before showing the line. Do districts with higher ratios generally have lower scores? Then look at districts with similar ratios. Their scores still differ. A line can summarise an average pattern without predicting every district perfectly. The differences around it give us a reason to look for other factors that matter for learning.

The range of the data also limits what we can learn. The observed ratios run from about 14 to 26. Using a line from these data to predict scores at a ratio of two would be extrapolation: extending a relationship beyond the values we have observed. A prediction inside the observed range still needs care, but a prediction far outside it requires an especially strong argument. Keep that range in mind as we discuss a realistic change from 22 to 20.

**Practice:** Districts at about the same student–teacher ratio have different scores. Does this prevent a line from describing their average pattern?

**Explanation:** No. A line can summarise the average pattern even when individual districts lie above and below it. Those differences tell us that staffing alone does not fully explain scores.

### 11. Use a DAG to make the causal story visible

A path is a route along connected arrows. An open path can carry an association. A blocked one cannot.

The two mechanisms can also be drawn. A node is a variable: X represents staffing, Y the score and C prior support. An arrow from C to X says that support enters the staffing mechanism. An arrow from C to Y says that support also enters the learning mechanism. The arrow from X to Y represents the proposed staffing effect. An absent arrow is an assumption that there is no additional direct mechanism between those variables in this model.

This is a directed acyclic graph, abbreviated DAG. Directed means that arrows have a direction. Acyclic means that following arrow directions cannot return to the same node. The diagram summarizes an assumed causal structure. It is not proof obtained from a scatterplot. Unshown background inputs still exist. Here they are taken to be independent, so they do not create an additional shared cause. A path is a route linking two variables. Open means an association can pass along that route. Blocked means it cannot. Later we will use dated nodes to represent feedback without drawing a cycle.

Each node represents a variable. An arrow represents a proposed direct causal link.

Directed: arrows have a direction. Acyclic: no directed loop.

Missing arrows and independent background inputs are assumptions.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=11&v=985e255fbd7d). Trace the paths and explain why each one is open or blocked.

### 12. Trace a path one connection at a time

Follow the connections first. Then check which way each arrow points.

A path is a sequence of distinct connected nodes. First trace X to Y along the direct arrow. Next trace X back to C and then forward to Y. Both are paths, even though the second traversal goes against the first arrow. Only the first is a directed causal path from staffing to scores.

Look at the arrow pointing into X. A path that starts this way is called a backdoor path. Here, prior support affects both staffing and scores. Even if staffing had no effect, the districts could still have different scores because of prior support. That mixing of two explanations is confounding.

Staffing affects scores
\(X\rightarrow Y\)

Prior support affects both
\(X\leftarrow C\rightarrow Y\)

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=12&v=985e255fbd7d). Try an available control and trace which routes open or close.

### 13. A common cause creates a backdoor comparison

Check the two routes separately. Holding prior support fixed closes the backdoor path and leaves the staffing arrow open.

Could the score gap reflect different resources before hiring? Follow the route through prior support to see what we can do about it. Suppose we compare districts at the same prior-support value. This is conditioning on C: restrict the comparison to a fixed value or account for it in a model. It changes which districts are compared. It does not set anyone's staffing by intervention. Using C as a control means holding its observed value fixed in the comparison. A regression is a statistical model relating an average outcome to stated explanatory variables. It can represent such a conditional comparison. Select C in the graph. The common-cause route through C closes, while the staffing-to-score arrow remains.

In the simple graph, holding support fixed closes the only drawn backdoor. A regression that correctly represents the conditional relationship could use that comparison, provided the needed staffing values occur at the support levels being compared. This availability is called overlap or support. The conclusion depends on the graph being adequate, on measuring C appropriately and on the comparison being available in the data.

Compare at fixed \(C\): block \(X\leftarrow C\rightarrow Y\)

Conditioning changes who we compare. An intervention changes how a variable is determined.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=13&v=985e255fbd7d). Try an available control and trace which routes open or close.

### 14. An intermediate mechanism is a mediator

A variable caused by staffing can carry part of its effect.

Keep the school question, but add teacher attention. Suppose staffing changes attention and attention changes scores. Teacher attention is a mediator: an intermediate variable on a directed causal path. The graph also allows a direct staffing route that does not pass through measured attention.

The total effect allows attention to respond to the staffing policy. Select attention as a control and the mediated route closes. A comparison at fixed attention asks a different question. It is not automatically a valid direct-effect estimate: attention may have other causes related to scores, and an intervention that fixes attention needs its own meaning. The practical lesson is to distinguish a prior common cause from a later mechanism before deciding what belongs in a regression.

Mediated route: \(X\rightarrow M\rightarrow Y\)

Total effect allows the mediator to respond.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=14&v=985e255fbd7d). Try an available control and trace which routes open or close.

### 15. Selection can create a relationship

A four-case scholarship example makes the mechanism visible.

Consider a constructed scholarship rule. Let P be one for strong preparation and zero otherwise. Let N be one for financial need and zero otherwise. These two characteristics are independent, with four equally likely combinations. Let S mark a scholarship award. Award it when preparation is one or need is one, including when both are one.

Before selection, half the applicants have need in either preparation group. Now keep recipients only, meaning S equals one. The zero-preparation, zero-need case disappears. Among recipients with zero preparation, everyone has need. Among recipients with preparation one, half have need.

Read the vertical bar in each probability as the words given that. Both probabilities refer to scholarship recipients, and each also fixes preparation. The relationship appeared when we selected on the award rule. Neither preparation nor need caused the other. The next diagram gives this selection pattern its technical name.

The four pairs \((P,N)\) are equally likely. They are \((0,0)\), \((0,1)\), \((1,0)\) and \((1,1)\).

An applicant receives a scholarship \((S=1)\) if \(P=1\) or \(N=1\). Only \((0,0)\) drops out.

Without strong preparation
\(\Pr(N=1\mid P=0,S=1)=1\)

With strong preparation
\(\Pr(N=1\mid P=1,S=1)=\tfrac12\)

### 16. A shared consequence behaves differently

Conditioning can open a route that was blocked.

Trace the path from preparation to financial need. Preparation points into scholarship selection, and need also points into selection. A node with two arrowheads meeting on this path is a collider. The path is blocked when we leave selection and its consequences alone.

Now compare only scholarship recipients. Look at the open path. Under this rule, a recipient without strong preparation must qualify through financial need. A well prepared recipient can qualify without need. This is the same selection pattern we saw in the four cases. Conditioning on a collider opens a path between its causes. An open path allows an association. Its size and sign depend on the model. To recognise a collider, check the arrowheads on the path you are actually tracing.

Collider: \(P\rightarrow S\leftarrow N\)

The collider blocks this path until we select scholarship recipients.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=16&v=985e255fbd7d). Try an available control and trace which routes open or close.

### 17. Selecting a consequence can also open the route

At a non-collider the two path arrows do not both point in. Holding that node fixed blocks the path.

Suppose scholarship status determines whether a usable award record exists. The record indicator is a descendant of scholarship selection: following an arrow forward from selection reaches the record. Add this fourth node to the previous diagram. We still want the relationship between preparation and need.

Select the record indicator rather than scholarship status. Information about a consequence of the collider can also open the path. For example, observing an award record may strongly reveal that an applicant received a scholarship. The same selection logic then applies indirectly. The general rule is to check both a collider and its descendants. Think back to the common cause. Its two arrows point out. A point on a path is not a collider if the arrows do not both point in. Holding that variable fixed blocks the route.

\(P\rightarrow S\leftarrow N\), with \(S\rightarrow R\)

Conditioning on a collider descendant can open its path.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=17&v=985e255fbd7d). Try an available control and trace which routes open or close.

### 18. Why the observed groups might differ

Could a difference that predates hiring influence both staffing and scores?

What could explain the score differences around the line? Consider the share of students who are English learners. This means students developing their English skills. Write Z for this share. It is measured as a percentage, so a district with 15 English learners out of 100 students has Z=15. A change from 15% to 16% is one percentage point.

Suppose language composition affects both hiring and test performance. It is then a common cause, a possible confounder of our comparison. For example, districts with greater learning needs might recruit extra teachers, while those needs also affect scores. The direction of the resulting distortion depends on how staffing and those needs are related. The diagram alone does not determine it.

Start at the staffing ratio, X. Trace the first arrow backwards to Z, the share of English learners. Now follow the other arrow from Z to the test score, Y. This is a backdoor path because language composition may affect both staffing and scores. To block this path, compare districts with the same share of English learners. Other differences between those districts may still matter.

\(Z\): English-learner share, in percent

Here \(Z\) is a possible confounder because it may cause both \(X\) and \(Y\).

\(X\leftarrow Z\rightarrow Y\): an alternative explanation

### 19. Law and order: identify the conviction comparison

A useful adjustment closes every drawn backdoor route.

Switch from schools to a law enforcement example. C is the probability of conviction and Y is time spent in crime. We want to study the arrow from C to Y. Enforcement intensity E affects both conviction and arrest probability A. Arrest also affects criminal time. The dashed node U represents unobserved background factors that affect enforcement, arrest and criminal time.

Start at conviction and walk backward to enforcement. One route continues through arrest to criminal time. Another continues backward to background and then forward to criminal time. Conditioning on enforcement blocks both routes because both pass through E as a noncollider. Use the checkbox to see what closes. The arrow from conviction to criminal time remains.

In this model, enforcement is an adjustment set, the variable or group of variables used to close the backdoor paths. The next slide changes the proposed cause from conviction to arrest. Follow the arrows again before reusing the same adjustment.

Target: \(\text{conviction probability}\rightarrow\text{criminal time}\)

Ask which variable closes every backdoor route.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=19&v=985e255fbd7d). Try an available control and trace which routes open or close.

### 20. Changing the target can change the required controls

The arrest comparison still has an unobserved route.

Keep the same model but make arrest probability the explanatory variable. Enforcement is already held fixed in this diagram. That closes the enforcement-based routes, yet unobserved background still affects both arrest and criminal time directly. The arrest-to-background-to-outcome backdoor remains open.

This is why a control set is tied to a target comparison. A variable that was sufficient for the conviction question need not be sufficient for the arrest question. The dashed background box also reminds us that naming a necessary control does not make it observed. We may need another design or better measurements rather than another command in the same dataset.

Compare the two diagrams and explain the remaining route in words. We will use the same habit with school staffing and later policy applications: specify the proposed cause, trace the alternatives, and state which assumptions or data close them. A fitted comparison is useful only when its meaning is clear.

Remaining route: \(A\leftarrow U\rightarrow Y\)

A control plan is specific to the chosen explanatory variable.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=20&v=985e255fbd7d). Try an available control and trace which routes open or close.

### 21. Before estimating, state what the data can answer

Put the elements of the school study together before choosing a regression. Name the population, the teacher-hiring intervention and the score outcome. Then choose one prior district difference that could affect both staffing and learning.

Write four connected sentences for a ministry reader. First state which districts your conclusion concerns. Next define what the hiring policy changes. In the third sentence explain a possible alternative cause of the observed score pattern. Finish with evidence that would help distinguish the hiring effect from that alternative. Use the worked explanation to check that each sentence answers part of the question.

Before estimating, state what the data can answer

**Practice:** Write four sentences naming the population, staffing intervention and outcome, one alternative explanation, and evidence that could address it.

**Explanation:** Our target is the specified population of school districts represented by a justified sampling design. The intervention hires comparable teachers to reduce students per teacher from 22 to 20 at fixed enrollment, with the test-score outcome defined for the same period. Prior family resources could affect both staffing choices and learning. Random allocation of a funded hiring offer, with implementation and spillovers checked, could help identify the effect of that offer.

### 22. Audit the school observations before estimating

Open a new do-file in the extracted folder. Choose an unused log name.

Open Stata, the software we use for the course. Extract the Stata bundle and set the working folder to the extracted files. Open a new do-file, a text file containing commands you can save and run again. Start a log to keep a record of the commands and results.

Import the school file. Each row describes one district. Check the score in points, students per teacher, the English learner share in percent and district income in thousands of dollars. Summarize reports counts, averages, spread and ranges.

Count districts where the English learner share exceeds twenty percent and has a recorded value. Stata puts missing numbers above ordinary numbers. That is why the second condition requires the share to be less than the missing value, written as a dot. Close the log and save your commands. What can these checks tell us about how the districts were selected?

log using audit01.log, text

import delimited schools.csv, varnames(1) asdouble

summarize score str el income

count if el>20 & el<.

log close

**Practice:** Use schools.csv in Stata. Verify the number of districts, inspect score, str, el and income, and count districts with recorded el above 20. Save your commands and output. Explain which sampling and causal claims cannot be verified merely by these counts.

### 23. Audit the school observations before estimating: explanation

Check the unit of observation and the units of each variable before comparing districts.

Each of the four hundred and twenty rows represents one district. Check the units first. Scores are in test points, staffing is in students per teacher, and the share of English learners is a percentage. Income is in thousands of dollars. In one hundred and eighteen districts, more than twenty percent of students are English learners. The average score is about six hundred and fifty four point one six. The average staffing ratio is about nineteen point six four students per teacher. We can verify these summaries in the Stata log. They cannot tell us how districts were selected or what hiring more teachers would do.

There are 420 district observations. The variables are district test score, students per teacher, English-learner percentage and district income in thousands of dollars. There are 118 districts with English-learner share above 20 percent. Mean score is about 654.157 and mean staffing ratio about 19.640. The overleaf_technical.do reference prints the summaries. Correct execution, documented units and an explicit population statement are required. Counts do not establish random sampling, independent errors or a causal staffing effect.

[Practice Q01.3](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=1&q=01.3)

**Practice:** In the arrest story, explain which path changes when arrest replaces conviction as the exposure. Return to staffing and name one prior cause of both staffing and scores.

## Appendix

Further examples, practice and technical derivations for study after the core lesson.

### 24. An intervention graph changes a different object

The policy removes incoming staffing arrows rather than selecting a subgroup.

Return to staffing. In the observed-data graph, prior support helps determine staffing. In the intervention graph shown here, the policy sets staffing to a specified value, so support no longer determines it. That incoming arrow has been removed. Support continues to affect learning, and staffing can still affect learning through its retained mechanism.

This operation corresponds to replacing the staffing equation in our numerical model. It differs from conditioning on support, which compares observed districts with the same support, and from conditioning on staffing, which selects districts with a particular observed ratio. The graph and the numerical model now tell the same story. Before using a counterfactual later in the course, we will specify the intervention, the mechanisms allowed to respond and the assumptions used to estimate its missing outcome.

Intervention: replace the assignment mechanism.

Conditioning: compare within an observed subgroup.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=24&v=985e255fbd7d). Try an available control and trace which routes open or close.

### 25. Would the result apply in a new setting?

Check credibility in the original setting and relevance to the new one.

Suppose the ministry now asks whether this California comparison should guide staffing in another country. The answer requires two separate checks. Internal validity asks whether a study identifies the claimed causal effect in its own setting. Identification means that the data and stated assumptions allow us to learn the effect we want, rather than a mixture of that effect and other influences.

External validity asks whether the result applies to the population and policy we now care about. Even a well-identified effect in California may differ elsewhere because class organisation, language needs, teacher training or starting ratios differ. A result must first be credible in its original setting before we ask how well it transfers, but credibility alone does not guarantee transfer.

Use these checks to propose a local study. Specify which schools we would study, what staffing change we would evaluate and how we would measure learning. Then explain what comparison could tell us what would have happened without the change. A concrete plan is more useful than assuming a precise effect from elsewhere must apply locally. This brings us back to the ministry's decision rather than leaving the analysis at a regression table.

**Practice:** Propose a local staffing study. Name the schools or districts, policy change, learning measure, comparison and main concern.

**Explanation:** For example, study school-level learning gains after a funded reduction in the staffing ratio. Compare funded schools with schools whose lack of funding gives a credible estimate of what would otherwise have happened. If struggling schools are selected for funding, the comparison must address their different expected progress.

### 26. Diagnose the claim

A test of the slope and a credible policy comparison answer different questions.

Suppose a report says the staffing slope is statistically significant, so hiring more teachers will raise scores by the fitted amount. Statistically significant means that a test finds the estimate unusually far from a proposed value, such as zero, under the test's assumptions. Separate that claim about the fitted slope from the claim about a hiring policy.

Pick a prior factor, such as family resources, that could affect both staffing and scores. A test of a slope does not tell us whether we have addressed that path. Rewrite the claim in two sentences. Name the fitted comparison and its units, then explain one reason the fitted amount could differ from the gain under hiring.

**Practice:** Rewrite: 'Significant slope proves that smaller classes cause higher scores.'

**Explanation:** Districts with lower student–teacher ratios have higher fitted scores in these data. A causal staffing effect would require a defensible comparison addressing factors such as family resources and staffing responses to student needs.

### 27. What would convince you next?

Choose new data or a new comparison to address a specific concern.

Suppose you can improve the study in one way. Adding more districts could make the estimated slope more precise. Precision means that estimates vary less across comparable samples, when the sampling conditions support that comparison. But more observations do not by themselves explain why districts chose different staffing levels.

If that choice is the main concern, a staffing offer allocated by chance could provide more useful evidence about the policy effect. A natural experiment is another possibility: an outside event or rule creates a comparison that can be argued to resemble random assignment. For example, an unexpected funding rule might alter teacher recruitment for some schools. We would still need to explain why the rule was unrelated to other changes in learning and whether it affected scores through other routes.

Choose an improvement by asking which concern it addresses. Better measurement can help us account for a relevant district difference. More districts can improve precision. A credible assignment rule can help identify a policy effect. These improvements may work together, but they do different jobs. Keeping those jobs separate will guide our model choices throughout the course.

**Practice:** Compare adding more districts with allocating a staffing offer by chance. What can each improve?

**Explanation:** More districts can improve precision if the sampling conditions are suitable. Chance allocation can support a causal comparison by making the offer unrelated to other factors before the policy. We must still check whether the offer was implemented and whether the groups were affected by other differences.

### 28. DAG practice: conviction and arrest

Hold enforcement fixed. Trace the arrows into arrest probability, then repeat for conviction.

In the law-and-order model, hold enforcement fixed. Which backdoor route from arrest probability to criminal time remains open? Explain why the same enforcement adjustment can be enough for the drawn conviction comparison but insufficient for arrest.

Name the target comparison first. Trace each route through the relevant variables and say whether it is directed, blocked or open under the stated conditioning. Use the diagram controls to test your proposed explanation before opening the worked reasoning.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=28&v=985e255fbd7d). Try an available control and trace which routes open or close.

**Practice:** In the law-and-order model, hold enforcement fixed. Which backdoor route from arrest probability to criminal time remains open? Explain why the same enforcement adjustment can be enough for the drawn conviction comparison but insufficient for arrest.

### 29. DAG practice: conviction and arrest: explanation

The two targets have different incoming arrows. Check which route survives the enforcement adjustment.

For arrest, the route \(A\leftarrow U\rightarrow Y\) remains open because unobserved background affects both arrest probability and criminal time. Holding enforcement fixed does not block that route.

For conviction, every drawn backdoor starts through enforcement, so conditioning on enforcement blocks those routes in this stated graph. The result is specific to the chosen explanatory variable and assumed arrows. If the real conviction process had another unmeasured parent affecting the outcome, that control set could also be insufficient.

For arrest, the route \(A\leftarrow U\rightarrow Y\) remains open because unobserved background affects both arrest probability and criminal time. Holding enforcement fixed does not block that route. For conviction, every drawn backdoor starts through enforcement, so conditioning on enforcement blocks those routes in this stated graph. The result is specific to the chosen explanatory variable and assumed arrows. If the real conviction process had another unmeasured parent affecting the outcome, that control set could also be insufficient.

## Worked example · Who received extra teachers?

Districts with low starting scores hire more teachers. Starting scores also predict later scores. Let S denote starting scores, H hiring and Y later scores.

Which path might make hiring look harmful?

Start with the reason each district hired teachers. If low scores led to hiring and also predict later scores, compare districts with similar starting scores.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=13&v=985e255fbd7d&study=0d990f4ed824#example)
