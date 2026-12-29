# 01. Economic questions, data and causal reasoning

Turn an economic question into a comparison that the data might support.

## Full class

### 01. Do smaller classes improve learning?

> **Start here**  The ministry is deciding whether to fund more teachers.  
> **Next**  How does predicting a score differ from estimating a hiring effect?  

Each dot is one district. Read students per teacher across and average test score up. The district ratio can differ from the size of a particular class.

Suppose an education ministry can hire more teachers. Would that improve learning? We want to compare the scores the same district would get with and without the extra teachers. That is a causal question because it asks what would change under a policy.

Each dot is one California school district, a local group of public schools. Read its students per teacher on the horizontal axis and its average test score on the vertical axis. A ratio of twenty means twenty students per teacher across the district. Individual classroom sizes can vary.

Predict what the dots will show, then select Next step to reveal the fitted line. It summarizes how scores and staffing vary together in these data. This observed relationship is called an association. The line's slope tells us how its height changes when we move one unit to the right. To use that slope for the hiring decision, we first need to understand who is being compared.

A fitted line summarizes the pattern in the dots. Its slope is the change in height for one step to the right.

**Practice:** Do you expect the line to slope upward or downward? Name one other district characteristic that could help explain the pattern.

**Explanation:** A downward slope is plausible: districts with more students per teacher may have lower scores. Family resources could also matter. For example, districts serving richer families may have both more teachers and higher scores. The graph lets us check the observed pattern. It does not yet isolate the effect of hiring teachers.

### 02. Which question are we answering?

> **Previous**  Districts with fewer students per teacher tend to score higher.  
> **Next**  Which districts should the ministry target for the largest gain?  

A variable is a characteristic that can differ across districts. Our outcome, the variable we want to understand, is the test score.

The ministry's question concerns a policy change, but the graph compares districts as they are. To see why this matters, separate three tasks we can do with data. Description reports the pattern we observe: districts with lower student–teacher ratios tend to have higher scores. Prediction uses information about a district to estimate a score we have not yet observed. Causal analysis asks what would happen if we changed staffing.

A useful prediction does not always answer the causal question. For example, average family income may help predict district scores and identify where extra learning support may be needed. To choose a staffing policy, we need a further piece of information: how scores would change when the number of teachers changes. A prediction of existing differences does not by itself provide that answer.

The outcome is the measure we want to explain or predict, here a test score. Throughout the course, a variable means a characteristic that can take different values, such as income, staffing or test score. Before choosing a statistical method, state what you want to learn about those variables. For this study, the description is a starting point. The final goal is to learn what hiring teachers would do to learning, and whether that gain would justify the cost.

Describe the observed pattern. Which districts already have higher scores?

Predict an unobserved score. How well will a new district do?

Ask about cause. How would hiring change this district’s score?

### 03. What would count as a policy decision?

> **Previous**  A hiring effect compares two staffing choices for the same district.  
> **Next**  What does one row in the school data represent?  

A ministry can fund one more teacher in each of 20 districts.

One team ranks districts by next year’s predicted score.

Consider two candidates. North would go from 60 to 66 points. South would go from 80 to 82.

The other team ranks districts by the gain expected from hiring. Could the lists differ? Which list helps the ministry choose where to hire for the largest gain?

**Solution**

South ranks higher by score. North gains 6 points and South gains 2. If the goal is the largest gain per hire at equal cost, choose North.

### 04. Define the observation before the equation

> **Previous**  The lowest predicted score need not imply the largest gain from hiring.  
> **Next**  How does giving each student equal weight change the average?  

Each row is one district. The small label \(i\) identifies the row. A sample is the set we observe, here 420 districts. The population is the full group we want to learn about.

Before writing an equation, decide what one row in the dataset represents. This is the unit of observation. Here it is a school district. We have 420 observations, so we write n=420, where n is the number of observations. We do not have one observation for every student or every classroom.

Let i identify a district. Write \(Y_i\) for its average test score, measured in score points, and \(X_i\) for its student–teacher ratio. Y is the outcome: the variable we want to explain. X is an explanatory variable, also called a regressor or covariate: a variable used to explain differences in the outcome. The subscript i simply tells us which district's values we are using.

The population is the full set of units we want to understand. The sample is the set we observe. Our 420 districts form the observed sample, and we must decide which wider population, if any, they represent. This dataset is a cross section because it compares different districts for one study period. A time series follows a unit over time. A panel follows the same identifiable units repeatedly, such as these districts each year. These different structures will give us different comparisons later in the course.

\(i\): school district

\(Y_i\): average score, in points

\(X_i\): students per teacher

\(n=420\) districts

A cross section compares units at one date. A panel follows the same identifiable units over time.

**Practice:** A panel follows the same units over time. Would ten years of data on these 420 districts form a panel? What if each year gave us a different set of districts?

**Explanation:** The first is a panel if district identities are tracked. The second may be repeated cross sections. The calendar alone does not create within-unit observations.

### 05. Who receives the most weight?

> **Previous**  Each row describes one district, so we have 420 observations.  
> **Next**  What information lets us follow a district over time?  

Two districts have 100 and 900 pupils. Their average scores are 60 and 80 points. Every pupil was tested.

Give each district one vote. The mean is \((60+80)/2=70\).

What is the mean score of all 1,000 pupils? Why is it closer to 80 than to 60?

District | First | Second
--- | --- | ---
Pupils | 100 | 900
Mean score | 60 | 80
Share of pupils | ? | ?

**Solution**

District | First | Second
--- | --- | ---
Pupils | 100 | 900
Mean score | 60 | 80
Share of pupils | 10% | 90%

The pupil mean is \((100\times60+900\times80)/1000=78\). The target population determines the weights.

### 06. Different data structures support different comparisons

> **Previous**  Larger districts count more when we give each student equal weight.  
> **Next**  Can two surveys tell us how much each student improved?  

Start with one row. Now add a year of observations. Can we match the same district across the two dates?

A cross section records different units at a particular time, such as the school districts in our application. A time series records an ordered sequence for a unit or an aggregate. Pooled cross sections combine samples from different dates without requiring the same people or firms to return. A panel follows identified units across dates.

These distinctions determine what comparisons are possible. A panel can compare a district with itself, while repeated cross sections can compare population averages without observing each person's change. None of these labels guarantees random sampling. We must also explain how observations entered the file and which population they represent.

A cross section compares units at one date. A time series follows a variable across dates.

Pooled cross sections combine samples from different dates. A panel follows the same units over time.

Data structure and sampling design are separate questions.

**Practice:** Which file lets you follow a district, annual surveys with fresh anonymous samples or repeated scores with district identifiers?

**Explanation:** Link the same districts by identifier. Anonymous surveys can measure changes in a population mean without identifying each district’s change.

### 07. Can we follow the same pupils?

> **Previous**  A panel links observations on the same units across dates.  
> **Next**  When can we treat the observations as independent draws?  

A school surveys 80 pupils in September and another 80 in May.

The school identifier repeats. The pupil identifiers are missing.

What can we learn if both samples represent the school at their dates?

**Solution**

We can compare school means over time. Individual changes require linked pupils. A change in composition could also move the mean.

### 08. Random sampling is a claim about how observations are drawn

> **Previous**  Without a way to match students, we can only compare groups.  
> **Next**  Who might a random sample of students on test day miss?  

Imagine putting one card for each district in a box. Each card gives a score and a staffing ratio. Draw a card, replace it and mix before drawing again.

What is uncertain before we draw a district? Its score is a random variable. The chance of drawing a score above seven hundred is a probability. Zero means impossible in this box, and one means certain.

Read both numbers on the card. The list of possible score and staffing pairs, together with their chances, is their joint distribution. The two numbers on one card can be closely related.

Put the card back and mix well. Knowing the first draw tells us nothing about the next. Each draw uses the same probabilities. We call these draws independent and identically distributed. In real data, a funding cut shared by neighbors could make their outcomes move together.

A random variable has an uncertain value before the draw. The chance of an event is its probability, between 0 and 1.

The joint distribution gives the possible pairs \((Y_i,X_i)\) and their probabilities. The two numbers on one card can be related.

Independent draws from the same distribution are called independent and identically distributed (iid). Independence concerns the draws, even when the same card appears twice.

**Practice:** If the score and staffing ratio on the same card tend to move together, does that violate independence across draws?

**Explanation:** No. Replacing and mixing the cards makes successive draws independent in this experiment. It leaves the relationship within a card intact.

### 09. Who is missing from the sampling list?

> **Previous**  A shared shock can link observations even in a large sample.  
> **Next**  How could prior support change both the number of teachers and the scores we observe?  

The cards we put in the box matter. Suppose schools draw names at random from a list of students present on test day.

A pupil with frequent absences is less likely to enter the list.

Would drawing twice as many names solve the problem?

**Solution**

A larger sample can give a more reliable average for students present that day. To study all enrolled students, draw from the enrollment list and follow up with absentees.

### 10. Start with a rule for how the outcome is produced

> **Previous**  Random selection among those present leaves out absent students.  
> **Next**  Why might two ways of lowering the staffing ratio give different results?  

Let \(X\) be students per teacher and \(Y\) the district score. Suppose prior support \(C\) affects both. Other influences on staffing and learning are \(V\) and \(U\).

Where could the link between the two numbers on one card come from? Imagine a district with extra financial support.

Start with staffing. More support pays for teachers. One extra unit of support lowers the number of students per teacher by one, keeping other staffing influences fixed.

Now read the score rule. One fewer student per teacher adds two points. Support can also buy books. At the same staffing ratio, each unit of support adds five points directly.

Try the numbers shown. Twenty two minus two plus two leaves a ratio of twenty two. Subtract forty four from seven hundred, then add ten and three. The score is six hundred sixty nine.

These are assumed rules. We call them structural equations because we assume we can replace the staffing rule and still use the same learning mechanism. In this example the three background inputs are independent. Which rule changes when the ministry hires teachers?

Staffing rule \(X=22-C+V\). More support can fund additional teachers, lowering the ratio.

Score rule \(Y=700-2X+5C+U\). Support can also improve learning directly.

With \(C=2\), \(V=2\) and \(U=3\), the first rule gives \(X=22\). Then \(Y=700-44+10+3=669\).

A structural equation describes a mechanism we assume stays in place when we replace a different rule. Assume independent background inputs \(C,V,U\) here.

**Practice:** Increase support by one unit and keep the two other inputs fixed. How much does the lower ratio add to the direct gain?

**Explanation:** One fewer pupil per teacher adds 2 points under the score rule. The total change is 7 points.

### 11. How many ways can the ratio fall?

> **Previous**  Prior support enters both the staffing rule and the score equation.  
> **Next**  What score would this district have under a ratio of 20?  

A district has 440 pupils and 20 teachers.

Plan A hires two teachers. Plan B moves 40 pupils elsewhere.

Both produce a ratio of 20. Would the same pupils face the same change?

**Solution**

Plan B changes the pupil group and possibly another district’s classes. Define the policy as hiring while keeping enrollment fixed.

### 12. Define the intervention before its counterfactual

> **Previous**  Both plans reach a ratio of 20. To isolate hiring, keep enrollment fixed.  
> **Next**  Which of a district’s two possible scores do we get to observe?  

An intervention specifies the action. Hire teachers at fixed enrollment to reach 20 students per teacher. The resulting score under this alternative is the counterfactual.

The district started with twenty-two students per teacher and scored 669 in our teaching model. Suppose it hires enough teachers to bring the ratio down to twenty, with enrollment and teacher characteristics held fixed.

Replace the staffing rule by setting X to twenty. Now use the score rule with the same background inputs. Substitute twenty for X and get 673. Compare those two scores. The change is four points for this district in this model.

A counterfactual is the outcome the same district would have under the specified alternative policy. Here we can calculate it because we stated how the score is produced. In real data we observe the outcome under the policy that occurred. Another district with a ratio of twenty may differ in background and support. Also specify how the policy reaches twenty. Hiring teachers and moving students could reach the same ratio while changing different parts of the score mechanism.

Intervene: replace the assignment rule by \(X=20\)

Alternative score: \(700-2(20)+5(2)+3=673\)

Same-district difference: \(673-669=4\) points

### 13. The comparison we want is partly missing

> **Previous**  Setting the ratio to 20 raises this district’s model score by four points.  
> **Next**  Which scores can we see when only North hires a teacher?  

A policy effect compares potential outcomes under two staffing choices.

We can now name the two outcomes without leaving their meaning implicit. For district i, Y subscript i of 20 is its score under the teacher-hiring intervention that sets the ratio to 20. Y subscript i of 22 is its score under the corresponding ratio-22 intervention. These are potential outcomes. Their difference is this district's causal effect for the specified period and implementations. The teaching model made that difference calculable because we supplied all its rules and inputs.

Recall the two scores from our model. With twenty-two students per teacher, the score is six hundred and sixty-nine. Hiring brings the ratio to twenty and the score to six hundred and seventy-three. If the district hires, we see only the second score.

In real data, we observe one staffing implementation and its resulting score. The other potential outcome is missing. Consistency is the assumption linking the observed score to the potential outcome under the intervention actually received. It requires that the recorded policy match the defined implementation. If extra teachers are taken from a neighboring district, that spillover must also be represented rather than silently ignored. Comparing other districts can help estimate the missing comparison only with an argument about assignment and comparability. Random assignment allocates the specified policy by chance. Observational data record choices made by others.

Potential outcomes are the scores this district would get under each policy. In the example \(Y_i(20)=673\) and \(Y_i(22)=669\).

Its causal gain is \(Y_i(20)-Y_i(22)=4\) points.

A spillover occurs if hiring in one district also changes another district’s score.

Consistency means that the observed score equals the potential score for the policy actually received.

### 14. Which two numbers could we actually record?

> **Previous**  We observe the score under just one of the two staffing choices.  
> **Next**  How can North score lower even when hiring helps both districts?  

Imagine two districts, North and South. Numbers are scores with the same pupils next year.

North would score 60 without hiring and 65 with hiring. South would score 80 and 85.

Only North hires. Cover the outcomes that cannot be observed.

Observed score | No hiring | Hiring
--- | --- | ---
North | ? | ?
South | ? | ?

**Solution**

Observed score | No hiring | Hiring
--- | --- | ---
North | Missing | 65
South | 80 | Missing

We see 65 in North and 80 in South. The two missing scores are known here only because we constructed the example.

### 15. Why does the comparison point the wrong way?

> **Previous**  We see North’s score with hiring and South’s score without it.  
> **Next**  Which districts should count when we average the gains?  

Return to North and South. Keep the two policies separate in each district.

Suppose two districts would score sixty and eighty without hiring.

Hiring adds five points in either district, but only the lower scoring district hires.

We observe sixty five against eighty, so the comparison reverses the sign of the effect.

Without hiring, North trails South by \(60-80=-20\) points.

The effect in either district is \(65-60=85-80=5\).

The observed gap is \(65-80=-15\). It combines \(-20\) and \(+5\).

### 16. Whose gain do we average?

> **Previous**  A gap between districts can hide a gain within each district.  
> **Next**  How can we write the two gains so the reader knows which districts count?  

Compare the same policy for two populations. Suppose 50 urban districts each gain 2 points and 50 rural districts each gain 6.

If two districts gain different amounts, which gain should the ministry report? Imagine one hundred districts. Fifty are urban and fifty are rural. Hiring would raise the score by two points in every urban district and six points in every rural district. Each group gets half the weight, so the average gain is four points. Now suppose only forty districts hire. Ten are urban and thirty are rural. If we ask how much the districts that hired gained, which group gets more weight? Work out the average before you check.

Give every district the same weight. Across all 100, the gain is \((50\times2+50\times6)/100=4\) points.

Only 40 districts hire. Of those, 10 are urban and 30 rural. Which gains now get more weight?

**Practice:** Find the average for the hiring districts. Why is it different?

**Explanation:** The gain is \((10\times2+30\times6)/40=5\) points. The rural share rose from one half to three quarters.

### 17. How do we label the two averages?

> **Previous**  The same gains average 4 for all districts and 5 for those that hire.  
> **Next**  What makes other districts useful for learning a missing outcome?  

Let \(D\) record the policy. \(D=1\) means hiring to reach 20 students per teacher and \(D=0\) means keeping 22. The corresponding scores are \(Y(1)\) and \(Y(0)\).

How do we write down the two averages we just found? Call hiring to reach twenty students per teacher policy one. Keeping twenty two is policy zero. The letter D records which policy a district chose. The letter Y stands for its score. For all districts, average the score under hiring minus the score without hiring. The letter E asks us to average. This is the average treatment effect, four points in our example. For hiring districts, read the vertical bar as given. Given that D equals one, we average those same gains only among districts that hired. This gives the average treatment effect on the treated. Which group received more weight in that average?

Read \(E\) as average. The average treatment effect (ATE) is \(E[Y(1)-Y(0)]\), or 4 points across all districts.

The vertical bar means “given.” The average treatment effect on the treated (ATT) is \(E[Y(1)-Y(0)\mid D=1]\), or 5 points among hiring districts.

**Practice:** Why does the rural gain receive more weight in the second average?

**Explanation:** Rural districts make up half of all districts but three quarters of the hiring districts. We changed whose gain we average.

### 18. How could we learn the missing score?

> **Previous**  Both averages use the same district gains. The group after the vertical bar tells us whose gains count.  
> **Next**  What assumptions would let us estimate the average gain for each population?  

In the example we knew both scores. In a data file we see just one for each district.

We just calculated average gains because the example gave us both possible scores. In real data we see only one. How could the districts that kept their staffing help us learn what would have happened to those that hired? Start within the rural group. We need some districts with each policy. We also need a reason to believe the districts that kept their staffing give us a fair comparison. A lottery within the group could give us that reason. A principal hiring because she expects scores to fall might take it away.

Within rural districts, look for some that hired and some that kept staffing unchanged. An empty group leaves no comparison.

A lottery can make those groups comparable. An expected fall in scores that triggers hiring can undermine the comparison.

**Practice:** Both choices occur in each group. Does that show the comparison is fair?

**Explanation:** No. A principal who expects scores to fall may hire first. Even within one location, hiring decisions can reveal something about future scores.

### 19. Average effects require a population and an identification argument

> **Previous**  We need both staffing choices and a reason to trust the comparison within each group.  
> **Next**  What if only a quarter of hiring districts have the larger gain?  

Identification asks whether assumptions and observed scores determine the average effect. Let \(C\) record location before hiring, urban or rural.

How could the scores we see tell us the average gain from hiring? Call a district's background before hiring C. Think of rural or urban location. Start with overlap. Within each group we need districts that hire and districts that do not. Next comes conditional exchangeability. Within the group, knowing the hiring decision should tell us nothing more about either potential score. The sideways symbol means independence. This is an assumption about how hiring decisions are made. Under that assumption, the average score under hiring for the whole group equals the corresponding average for those who hired. Consistency connects that last average to the scores we observe. Repeat the argument for districts that kept their staffing unchanged. Finally, subtract the two observed averages within each group. Weight those differences by the share of each group in the population. We have expressed the effect in terms of observable comparisons. That is identification. Estimation uses sample data to put a number on it.

Overlap means both choices occur within each group. The hiring probability satisfies \(0<P(D=1\mid C)<1\).

Conditional exchangeability means independence (\(\perp\)) within groups. \((Y(1),Y(0))\perp D\mid C\).

Thus the average hiring score for a whole group equals that for its hiring districts. \(E[Y(1)\mid C]=E[Y(1)\mid D=1,C]\).

Consistency means we observe the score for the policy received, \(Y=Y(D)\). So \(E[Y(1)\mid D=1,C]=E[Y\mid D=1,C]\).

Do the same for \(D=0\). Weight the gaps by population shares. \(\mathrm{ATE}=E_C[E(Y\mid D=1,C)-E(Y\mid D=0,C)]\).

[Change the target population](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=19&v=6308a1f2e409). Which districts count more in the average?

**Practice:** What would change if we wanted the ATT instead?

**Explanation:** Keep the same within-group comparisons. Weight each by its share among districts that hire. A group with no hiring districts has zero weight.

### 20. Which group gains more on average?

> **Previous**  The average gain depends on the mix of districts in the target group.  
> **Next**  What comparison disappears if every rural district hires?  

Urban districts gain 2 points and rural districts gain 6. Half of all districts are rural. Previously 30 of the 40 hiring districts were rural.

Average over all districts. \(0.5(6)+0.5(2)=4\).

Suppose only 10 of the 40 hiring districts are now rural. What is the new mean gain among those that hire? What happens to the average for all districts?

**Solution**

The average among hiring districts is \(0.25(6)+0.75(2)=3\) points, down from 5. The rural share among all districts stays at one half, so their overall average gain stays at 4.

### 21. What if every rural district hires?

> **Previous**  Giving less weight to districts with larger gains lowers the average.  
> **Next**  How can we combine rural and urban comparisons when both are available?  

Now change who hires. Half the districts are rural. Every rural district hires and half the urban districts hire.

List the four possible combinations of location and hiring.

Which mean is missing and which comparison remains available?

**Solution**

There is no observed rural mean without hiring. The urban contrast is available. A claim about all districts needs more evidence or an assumption about the missing mean.

### 22. Can we reconstruct a fair comparison?

> **Previous**  We lack a rural district without hiring to use for comparison.  
> **Next**  Where does the graph give us evidence about staffing ratios?  

Restore both hiring choices in each location. Assume hiring is as good as random within each location, the policy is consistent and there are no spillovers.

Rural districts average 74 with hiring and 68 without it. Urban districts average 83 with hiring and 81 without it.

Give each location half the weight. What has to be true for a causal reading?

**Solution**

The weighted difference is \((6+2)/2=4\). If a funding shock drives both hiring and scores within location, location alone does not justify the comparison.

### 23. Read the data before fitting a line

> **Previous**  We weight comparable within-group differences by the target group shares.  
> **Next**  What could hiring more teachers change first?  

Return to the California dots. If we want to compare 20 with 22 students per teacher, are there districts near both values? Check the horizontal range first.

The counterfactual is missing, so our first step is to understand the observations we do have. This graph is a scatterplot: it places one dot at each district's pair of X and Y values. Moving right means more students per teacher. Moving up means a higher score. The vertical scale is in score points, not percentages.

Look at the dots before showing the line. Do districts with higher ratios generally have lower scores? Then look at districts with similar ratios. Their scores still differ. A line can summarize an average pattern without predicting every district perfectly. The differences around it give us a reason to look for other factors that matter for learning.

The range of the data also limits what we can learn. The observed ratios run from about 14 to 26. Using a line from these data to predict scores at a ratio of two would be extrapolation: extending a relationship beyond the values we have observed. A prediction inside the observed range still needs care, but a prediction far outside it requires an especially strong argument. Keep that range in mind as we discuss a realistic change from 22 to 20.

**Practice:** Districts at about the same student–teacher ratio have different scores. Does this prevent a line from describing their average pattern?

**Explanation:** No. A line can summarize the average pattern even when individual districts lie above and below it. Those differences tell us that staffing alone does not fully explain scores.

### 24. From a scatterplot to one arrow

> **Previous**  Districts with similar staffing ratios can still have very different scores.  
> **Next**  Could hiring affect scores without an arrow directly to scores?  

The scatterplot shows pairs of observed values. To explain the pattern, propose what hiring could change first.

Our scatterplot shows what varies across districts. What would have to happen for a smaller class to improve a score? Start with two boxes. Each box is a node, a variable that can take different values. Draw an arrow from hiring to teacher attention. Read it aloud. We assume that hiring can change attention directly. The arrow says nothing about how large that change is. Could the scatterplot alone tell us which way to draw it?

Each node stands for a variable, such as the number of teachers hired or minutes of attention per pupil.

An arrow proposes a direct causal link in this model. Its length and direction tell us neither the size nor the sign of the effect.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=24&v=6308a1f2e409).

**Practice:** Draw the first arrow. Would smaller classes prove it belongs there?

**Explanation:** Hiring points to attention. Seeing smaller classes alone tells us nothing about how teachers actually use their time.

### 25. One step or several steps?

> **Previous**  An arrow records a causal assumption that the scatterplot alone cannot establish.  
> **Next**  Which hiring decision can respond to this year’s score?  

Could hiring affect scores without an arrow directly to scores?

Now add a test score. Follow the arrows from hiring through attention to the score. We call this a directed path because we follow every arrow forward. Attention is a parent of the score. The score is its child. These words mean one arrow apart. Hiring is also an ancestor of the score, and the score is a descendant of hiring. Notice the missing arrow. In this model, hiring can still matter, but only through attention.

A directed path follows arrows forward. Two nodes linked by one arrow are adjacent.

A parent points to a child. Attention is a parent of the score.

An ancestor can reach a descendant by one or more forward steps. Hiring reaches the score through attention.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=25&v=6308a1f2e409).

**Practice:** Select a node. Is hiring a parent of the score here?

**Explanation:** No. It is an ancestor. Add a direct arrow only if there is a mechanism beyond attention.

### 26. Can feedback fit in a DAG?

> **Previous**  A missing direct arrow still allows an effect through intermediate variables.  
> **Next**  Which arrows show how a grant can improve scores?  

A directed acyclic graph (DAG) uses arrows and forbids loops that follow the arrows back to the start. Which hiring decision could respond to this year’s score?

Suppose low scores lead the district to hire again. Try adding an arrow from the score back to the original hiring decision. Following the arrows now brings us back to our starting point. That is a directed cycle. A directed acyclic graph, or DAG, rules out these loops. How could we keep the feedback story? Give next year's hiring its own node. A later score can affect a future decision without changing a decision in the past.

A directed cycle returns to its starting node by following arrows forward.

A directed acyclic graph (DAG) has arrows and no directed cycles.

Use separate nodes for hiring before the test and hiring after the test.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=26&v=6308a1f2e409).

**Practice:** Try both return arrows. Which one respects the calendar?

**Explanation:** A score can affect next year’s hiring. An arrow back to the original hiring decision would close a directed loop.

### 27. Draw the grant story

> **Previous**  Dating the decisions lets us draw feedback without a directed cycle.  
> **Next**  How can we draw our assumptions about staffing and scores?  

A grant pays for teachers and books. Both can improve scores. What arrows does this story require?

Let's draw one from scratch. A district receives a grant. The grant pays for more teachers and also buys books. Both the extra teachers and the books can raise scores. Choose a cause first, then its direct effect. Repeat until every sentence has a place in your graph. Should the grant point straight to scores? If those are the only two ways the money helps, both are already drawn. An extra arrow would make a new claim.

Assume these are the only two ways the grant works.

Start with the grant. Draw one arrow for each direct link.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=27&v=6308a1f2e409).

**Practice:** Draw the graph, then explain why there is no separate grant-to-score arrow.

**Explanation:** The grant points to teachers and to books. Teachers and books each point to scores. Another direct arrow would assert an additional mechanism.

### 28. Use a DAG to make the causal story visible

> **Previous**  Two directed paths can carry the effect of the same grant.  
> **Next**  Why might districts that hire more teachers also have higher scores?  

Return to district staffing. We now allow a direct staffing effect and a second explanation involving prior support.

The two mechanisms can also be drawn. A node is a variable: X represents staffing, Y the score and C prior support. An arrow from C to X says that support enters the staffing mechanism. An arrow from C to Y says that support also enters the learning mechanism. The arrow from X to Y represents the proposed staffing effect. An absent arrow is an assumption that there is no additional direct mechanism between those variables in this model.

This is a directed acyclic graph, abbreviated DAG. Directed means that arrows have a direction. Acyclic means that following arrow directions cannot return to the same node. The diagram summarizes an assumed causal structure. It is not proof obtained from a scatterplot. Unshown background inputs still exist. Here they are taken to be independent, so they do not create an additional shared cause. A path is a route linking two variables. Open means an association can pass along that route. Blocked means it cannot. Later we will use dated nodes to represent feedback without drawing a cycle.

Each node represents a variable. An arrow represents a proposed direct causal link.

Acyclic means no directed loop. A path is open if it can transmit association. A block stops that route.

Assume no hidden common causes beyond those drawn. A missing arrow rules out a direct link in this model.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=28&v=6308a1f2e409). Trace the paths and explain why each one is open or blocked.

**Practice:** What does a missing arrow from support to scores rule out here?

**Explanation:** Removing that arrow would rule out a direct effect of support on scores in this model. An indirect effect through staffing could remain.

### 29. Trace a path in either direction

> **Previous**  Each arrow in the diagram represents a proposed direct causal link.  
> **Next**  Can a ten-point score gap disappear within each support group?  

Why might districts that hire more teachers also have higher scores?

A path joins two variables by a sequence of links. When we look for possible associations, we can walk against an arrow. Try walking from hiring back to prior support and then forward to scores. Two arrows leave the same cause. We call that shape a fork. Even if hiring has no effect, a comparison can pick up the influence of support. Tracing an arrow backward does not reverse what it means.

A path links distinct nodes. You may trace a link in either direction when looking for possible associations.

In a fork, two arrows leave a common cause. Walking backward along one arrow never reverses its causal meaning.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=29&v=6308a1f2e409).

**Practice:** Trace the path from hiring through prior support to scores. Is it directed from hiring to scores?

**Explanation:** No. The first arrow points into hiring. Prior support could help districts hire and also help pupils learn.

### 30. Compare districts with the same support

> **Previous**  A fork can connect hiring to scores even if hiring has no causal effect.  
> **Next**  Which path could link staffing and scores even if hiring had no effect?  

Compare the four districts that hired with the four that did not. Then compare districts within each support group. Why might the first gap disappear?

Here are eight districts. The four with less support score sixty each. The four with more support score eighty each. Three of the four districts that hire have more support. Only one of the four that do not hire has more support. Compare the two averages. Now hold support fixed. That is what conditioning means here. Within either support group, the score gap disappears. The ten point gap came entirely from mixing the groups in different proportions.

All four low-support districts score 60. All four high-support districts score 80. Three high-support districts and one low-support district hire.

Conditioning here means comparing districts at the same support level. It changes the comparison and leaves the arrows intact.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=30&v=6308a1f2e409).

**Practice:** Calculate each hiring group’s average. Repeat within each support level.

**Explanation:** Hiring districts average \((60+3\times80)/4=75\). Other districts average \((3\times60+80)/4=65\). Both within-support gaps are zero.

### 31. Trace a path one connection at a time

> **Previous**  A control for the common cause can remove a gap created by the mix of districts.  
> **Next**  How do we draw the roles of past achievement and tutoring?  

Let \(X\) be staffing, \(Y\) the score and \(C\) prior support. A backdoor path starts with an arrow pointing into the proposed cause \(X\).

A path is a sequence of distinct connected nodes. First trace X to Y along the direct arrow. Next trace X back to C and then forward to Y. Both are paths, even though the second traversal goes against the first arrow. Only the first is a directed causal path from staffing to scores.

Look at the arrow pointing into X. A path that starts this way is called a backdoor path. Here, prior support affects both staffing and scores. Even if staffing had no effect, the districts could still have different scores because of prior support. That mixing of two explanations is confounding.

Staffing affects scores
\(X\rightarrow Y\)

Prior support affects both
\(X\leftarrow C\rightarrow Y\)

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=31&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 32. Draw the story before naming the path

> **Previous**  The path through prior support starts with an arrow into staffing.  
> **Next**  What changes when we compare districts with the same prior support?  

Past achievement affects hiring and next year’s scores. Hiring changes tutoring time, which affects scores.

Use four nodes. Put past achievement first and the new score last.

Draw only the four direct arrows in the story. Start at hiring and trace each path to scores. Which path begins by following an arrow backward?

**Solution**

Past achievement points to both hiring and scores. Hiring points to tutoring, which points to scores. The route through past achievement starts with an incoming arrow.

### 33. A common cause creates a backdoor comparison

> **Previous**  Past achievement comes before hiring, while tutoring can change afterward.  
> **Next**  If more attention explains the entire gain, what does fixing attention remove?  

Check the two routes separately. Holding prior support fixed closes the backdoor path and leaves the staffing arrow open.

Could the score gap reflect different resources before hiring? Follow the route through prior support to see what we can do about it. Suppose we compare districts at the same prior-support value. This is conditioning on C: restrict the comparison to a fixed value or account for it in a model. It changes which districts are compared. It does not set anyone's staffing by intervention. Using C as a control means holding its observed value fixed in the comparison. A regression is a statistical model relating an average outcome to stated explanatory variables. It can represent such a conditional comparison. Select C in the graph. The common-cause route through C closes, while the staffing-to-score arrow remains.

In the simple graph, holding support fixed closes the only drawn backdoor. A regression that correctly represents the conditional relationship could use that comparison, provided the needed staffing values occur at the support levels being compared. This availability is called overlap or support. The conclusion depends on the graph being adequate, on measuring C appropriately and on the comparison being available in the data.

Compare at fixed \(C\): block \(X\leftarrow C\rightarrow Y\)

Conditioning changes who we compare. An intervention changes how a variable is determined.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=33&v=6308a1f2e409). Try an available control and trace which routes open or close.

**Practice:** When we compare districts at fixed support, do we erase the arrow from support to staffing?

**Explanation:** No. We change the comparison. A policy that sets staffing directly would replace the staffing rule.

### 34. Keep the mechanism in the comparison

> **Previous**  Holding support fixed blocks the path through that common cause.  
> **Next**  What if staffing affects scores through teacher attention?  

Holding prior support fixed removed a difference that existed before hiring. Should we also hold teacher attention fixed if it changes because of hiring?

Now replace the common cause with a chain. Suppose hiring adds two minutes of attention per pupil. Each extra minute raises the score by three points. Assume there is no other effect of hiring. How much does the score change? Follow the arrows forward. Two times three gives six points. Now hold attention fixed. The six points disappear from this comparison too. This time we have removed the very effect we wanted to measure.

Hiring adds 2 minutes of attention per pupil. Each minute adds 3 points. Assume these effects add up and hiring has no other route to scores.

The total effect allows attention to change. Fixing attention blocks this chain.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=34&v=6308a1f2e409).

**Practice:** Predict the score gain, then hold attention fixed. Is this the same reason the gap fell in the fork?

**Explanation:** The total gain is \(2\times3=6\) points. At fixed attention the direct effect is zero by assumption. In the fork we removed a difference that preceded hiring.

### 35. An intermediate mechanism is a mediator

> **Previous**  Closing a chain can remove an effect that belongs in the answer.  
> **Next**  How would freezing tutoring hours affect the gain from hiring?  

The six points pass through attention. A mediator is an intermediate variable that carries some or all of a causal effect.

Keep the school question, but add teacher attention. Suppose staffing changes attention and attention changes scores. Teacher attention is a mediator: an intermediate variable on a directed causal path. The graph also allows a direct staffing route that does not pass through measured attention.

The total effect allows attention to respond to the staffing policy. Select attention as a control and the mediated route closes. A comparison at fixed attention asks a different question. It is not automatically a valid direct-effect estimate: attention may have other causes related to scores, and an intervention that fixes attention needs its own meaning. The practical lesson is to distinguish a prior common cause from a later mechanism before deciding what belongs in a regression.

Staffing \(X\) changes attention \(M\), which changes the score \(Y\). The chain is \(X\rightarrow M\rightarrow Y\).

Total effect allows the mediator to respond.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=35&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 36. What does holding tutoring fixed remove?

> **Previous**  The total effect includes any change that works through attention.  
> **Next**  Why might preparation and need be related among scholarship recipients?  

Hiring adds two hours of tutoring worth three points each. It also raises scores by one point through better feedback. Assume these gains add.

Calculate the gain when tutoring responds naturally.

How much of the total gain remains if tutoring stays at its old level?

**Solution**

The total is \(2(3)+1=7\) points. Freezing tutoring leaves 1 point through feedback. This policy calculation assumes the stated mechanisms.

### 37. Selection can create a relationship

> **Previous**  Freezing tutoring removes the gain carried by tutoring.  
> **Next**  What happens when two arrows point into scholarship selection?  

What if we hold a consequence fixed? Let 1 mean present and 0 absent for preparation \(P\), financial need \(N\) and award \(S\). Read \(\Pr\) as probability and the bar as given.

Consider a constructed scholarship rule. Let P be one for strong preparation and zero otherwise. Let N be one for financial need and zero otherwise. These two characteristics are independent, with four equally likely combinations. Let S mark a scholarship award. Award it when preparation is one or need is one, including when both are one.

Before selection, half the applicants have need in either preparation group. Now keep recipients only, meaning S equals one. The zero-preparation, zero-need case disappears. Among recipients with zero preparation, everyone has need. Among recipients with preparation one, half have need.

Read the vertical bar in each probability as the words given that. Both probabilities refer to scholarship recipients, and each also fixes preparation. The relationship appeared when we selected on the award rule. Neither preparation nor need caused the other. The next diagram gives this selection pattern its technical name.

The four pairs \((P,N)\) are equally likely. They are \((0,0)\), \((0,1)\), \((1,0)\) and \((1,1)\).

An applicant receives a scholarship \((S=1)\) if \(P=1\) or \(N=1\). Only \((0,0)\) drops out.

Without strong preparation
\(\Pr(N=1\mid P=0,S=1)=1\)

With strong preparation
\(\Pr(N=1\mid P=1,S=1)=\tfrac12\)

### 38. A shared consequence behaves differently

> **Previous**  An award rule can link two traits that were independent among applicants.  
> **Next**  How could admitting students on either of two criteria link those traits?  

A collider is an interior node where the two arrows on the path point inward. Here both preparation and need can lead to an award.

Trace the path from preparation to financial need. Preparation points into scholarship selection, and need also points into selection. A node with two arrowheads meeting on this path is a collider. The path is blocked when we leave selection and its consequences alone.

Now compare only scholarship recipients. Look at the open path. Under this rule, a recipient without strong preparation must qualify through financial need. A well prepared recipient can qualify without need. This is the same selection pattern we saw in the four cases. Conditioning on a collider opens a path between its causes. An open path allows an association. Its size and sign depend on the model. To recognize a collider, check the arrowheads on the path you are actually tracing.

Collider: \(P\rightarrow S\leftarrow N\)

The collider blocks this path until we select scholarship recipients.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=38&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 39. Can admission create an association?

> **Previous**  Selecting recipients opens the path through the award decision.  
> **Next**  What if we select applicants who have an award record?  

A program admits a pupil if either high need or strong motivation is present. Each trait is independently present in half the population.

In a group of 100, suppose the four combinations occur 25 times each. Cross out the 25 with neither trait.

Among admitted pupils, compare motivation for those with and without high need.

Among admitted pupils | Motivated | Less motivated
--- | --- | ---
High need | 25 | 25
Lower need | 25 | ?

**Solution**

Among admitted pupils | Motivated | Less motivated
--- | --- | ---
High need | 25 | 25
Lower need | 25 | 0

With high need, 25 of 50 are motivated. Without high need, all 25 are. Admission is the common consequence we selected on.

### 40. Selecting a consequence can also open the route

> **Previous**  Admission can link need and motivation even if they started out independent.  
> **Next**  What does a record tell us about the award decision?  

An award \(S\) can leave a record \(R\). A descendant is a variable reached by following arrows forward. If we select on the record, what do we learn about the award?

Suppose scholarship status determines whether a usable award record exists. The record indicator is a descendant of scholarship selection: following an arrow forward from selection reaches the record. Add this fourth node to the previous diagram. We still want the relationship between preparation and need.

Select the record indicator rather than scholarship status. Information about a consequence of the collider can also open the path. For example, observing an award record may strongly reveal that an applicant received a scholarship. The same selection logic then applies indirectly. The general rule is to check both a collider and its descendants. Think back to the common cause. Its two arrows point out. A point on a path is not a collider if the arrows do not both point in. Holding that variable fixed blocks the route.

\(P\rightarrow S\leftarrow N\), with \(S\rightarrow R\)

Conditioning on a collider descendant can open its path.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=40&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 41. Select an award or select its record

> **Previous**  A record can reveal selection and open the same path indirectly.  
> **Next**  Does opening a collider guarantee that the whole path is open?  

What does a record tell us about the award decision?

Return to the four scholarship applicants. Before you click, predict the share with financial need in each preparation group. Now select recipients. The two arrows meet at the award decision, so we have conditioned on a collider. Every recipient without strong preparation has need. Only half of the well prepared recipients have need. What if only recipients appear in the records? Selecting a record gives away the decision. The path opens even though we never used the award column.

Each pair of preparation and need values occurs once. Either trait qualifies the applicant. A record exists exactly when an award is made.

A collider has two incoming arrowheads on this path. Conditioning on the collider or its descendant opens this path.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=41&v=6308a1f2e409).

**Practice:** Compute the share with need among applicants without and with strong preparation, first for all four, then for recorded applicants.

**Explanation:** All applicants give \(1/2\) and \(1/2\). The records give \(1/1\) and \(1/2\). Selection links the traits even though neither causes the other.

### 42. Check every interior node

> **Previous**  Selecting records can have the same consequence as selecting recipients.  
> **Next**  What if grades affect scores directly as well?  

Trace tutoring to scores. Grades affect tutoring and admission. Need affects admission and scores. Does selecting admitted students open the entire route?

Let's trace a longer path from tutoring to scores. Prior grades influence tutoring and admission. Financial need also affects admission and can influence scores. Find the two arrows that meet at admission. This collider blocks our path until we select on it or one of its descendants. Now select admitted students. Is the path still open if we also hold prior grades fixed? No. Prior performance is a common cause here. One block anywhere along a path is enough.

Interior nodes lie between the endpoints. At a collider, both path arrows point in. It blocks unless we condition on it or a descendant.

At any other interior node, conditioning blocks the path. One block anywhere is enough.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=42&v=6308a1f2e409).

**Practice:** Select admission. Then hold grades fixed. Finally, try holding only need fixed.

**Explanation:** Admission alone opens the path. Grades or need blocks it. Classify each node using the two arrows on the path you are tracing.

### 43. From one path to all paths

> **Previous**  Opening the admission collider does not override a block at prior grades.  
> **Next**  How do we draw a policy that sets the staffing ratio?  

What if grades affect scores directly as well?

What if prior grades also directly affect later scores? Add that arrow. We now have two paths to check. Admission still blocks the longer path when nobody is selected. The shorter path through grades stays open. Hold grades fixed. Both paths are now blocked. When every path between two variables is blocked given our controls, we say the variables are d-separated. If the graph correctly describes how the data are generated, this implies conditional independence. An open path permits an association without guaranteeing one.

Trace every path between tutoring and scores. One open path permits an association. Effects along different paths can cancel.

When all paths are blocked, the endpoints are d-separated. The model implies conditional independence. Within each control group, knowing tutoring tells us nothing more about the distribution of scores.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=43&v=6308a1f2e409).

**Practice:** Add the grades-to-score arrow. Which control blocks both routes, even among admitted students?

**Explanation:** Prior grades. The longer route can also be blocked at need, but that leaves the short fork open. The claim assumes the graph includes the relevant shared causes.

### 44. An intervention graph changes a different object

> **Previous**  D-separation requires every path to be blocked given the chosen controls.  
> **Next**  How might language needs affect both staffing and scores?  

Setting staffing directly cuts arrows into staffing. Its consequences can still change. Comparing at fixed support leaves the staffing rule in place.

Return to staffing. In the observed-data graph, prior support helps determine staffing. In the intervention graph shown here, the policy sets staffing to a specified value, so support no longer determines it. That incoming arrow has been removed. Support continues to affect learning, and staffing can still affect learning through its retained mechanism.

This operation corresponds to replacing the staffing equation in our numerical model. It differs from conditioning on support, which compares observed districts with the same support, and from conditioning on staffing, which selects districts with a particular observed ratio. The graph and the numerical model now tell the same story. Before using a counterfactual later in the course, we will specify the intervention, the mechanisms allowed to respond and the assumptions used to estimate its missing outcome.

Intervention: replace the assignment mechanism.

Conditioning: compare within an observed subgroup.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=44&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 45. Why the observed groups might differ

> **Previous**  Setting the ratio removes the arrows into staffing in the policy graph.  
> **Next**  Which comparison keeps the gain through attendance?  

The grant story suggested a common cause. In the district data, could the share of students learning English play that role?

What could explain the score differences around the line? Consider the share of students who are English learners. This means students developing their English skills. Write Z for this share. It is measured as a percentage, so a district with 15 English learners out of 100 students has Z=15. A change from 15% to 16% is one percentage point.

Suppose language composition affects both hiring and test performance. It is then a common cause, a possible confounder of our comparison. For example, districts with greater learning needs might recruit extra teachers, while those needs also affect scores. The direction of the resulting distortion depends on how staffing and those needs are related. The diagram alone does not determine it.

Start at the staffing ratio, X. Follow the first arrow backward to Z, the share of English learners. Then follow the arrow forward from Z to the test score, Y. This route enters X through an incoming arrow, so we call it a backdoor path. Comparing districts with the same share of English learners blocks this path. Other differences can still matter.

\(Z\) is the percentage of pupils learning English before hiring. The staffing ratio is \(X\) and the score is \(Y\).

Here \(Z\) is a possible confounder because it may cause both \(X\) and \(Y\).

\(X\leftarrow Z\rightarrow Y\): an alternative explanation

### 46. Choose controls for a total effect

> **Previous**  A cause that precedes the policy can affect both the decision and the outcome.  
> **Next**  How can a survey distort the apparent return to training?  

Include attendance gains in the total effect of tutoring.

Suppose tutoring can now raise scores by improving attendance. We want its total effect, including the gain through attendance. First trace every path that starts with an arrow into tutoring. These are the backdoor paths. A sufficient rule is to block all of them without using any descendant of tutoring. Try prior grades alone. Then add attendance. Can you see which part of the effect you would lose? An estimator is the rule we use to calculate an estimate. It is unbiased if, across repeated samples, it gives the right answer on average. A valid adjustment set alone cannot guarantee this.

An adjustment set lists what we hold fixed. One sufficient rule, the backdoor criterion, blocks every path to scores starting with an arrow into tutoring. Use no descendant of tutoring.

Keep the route through attendance open. Both tutoring choices must occur within groups.

An estimator is a calculation rule. It is unbiased if repeated samples give the target on average.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=46&v=6308a1f2e409).

**Practice:** Try grades, admission and attendance. Can the graph alone guarantee an unbiased estimate?

**Explanation:** Grades alone suffice here. Attendance is a descendant on the causal path. Unbiased means correct on average over repeated samples. The graph alone cannot ensure that property of an estimator.

### 47. Draw a training program from words

> **Previous**  Grades close both backdoors while keeping the attendance mechanism intact.  
> **Next**  How could we compare conviction risks at the same level of enforcement?  

Prior pay affects enrollment and later pay. Training raises skills, which raise pay. Enrollment and later pay affect survey response.

Try a new story without looking at the solution. Prior earnings influence both training enrollment and later pay. Training improves skills, which raise pay. Enrollment and pay also determine who answers a survey. Draw only these direct links. Then choose a comparison for the total effect of training on pay. What changes if you can see only survey respondents? Even after you account for prior earnings, selecting respondents can create a new association between training and pay.

Treat training as enrollment. Assume only the direct links stated above.

Target the total effect of enrollment on later pay. Compare a complete dataset with a file containing only respondents.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=47&v=6308a1f2e409).

**Practice:** Draw all six links. Choose controls with full data. Try the same plan for respondents alone.

**Explanation:** Prior pay points to enrollment and later pay. Enrollment points to skills, then skills to later pay. Enrollment and later pay point to response. Hold prior pay fixed and keep the skills path. Selecting respondents opens the response collider.

### 48. Law and order: identify the conviction comparison

> **Previous**  Selection on survey response can open a path that prior pay cannot block.  
> **Next**  Would holding arrest risk fixed block every path into conviction?  

Keep two risks separate. Arrest is being caught. Conviction is being found guilty. Why might enforcement affect both conviction risk and time spent in crime?

Switch from schools to a law enforcement example. C is the probability of conviction and Y is time spent in crime. We want to study the arrow from C to Y. Enforcement intensity E affects both conviction and arrest probability A. Arrest also affects criminal time. The dashed node U represents unobserved background factors that affect enforcement, arrest and criminal time.

Start at conviction and walk backward to enforcement. One route continues through arrest to criminal time. Another continues backward to background and then forward to criminal time. Conditioning on enforcement blocks both routes because both pass through E as a noncollider. Use the checkbox to see what closes. The arrow from conviction to criminal time remains.

In this model, enforcement is an adjustment set, the variable or group of variables used to close the backdoor paths. What if we ask about arrest instead of conviction? Follow the arrows again before reusing the same adjustment.

Target: \(\text{conviction probability}\rightarrow\text{criminal time}\)

Ask which variable closes every backdoor route.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=48&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 49. Which path survives control for arrest?

> **Previous**  In this graph, every backdoor path from conviction goes through enforcement.  
> **Next**  What changes if the question is about arrest risk instead?  

Before changing the question to arrest risk, keep conviction risk as the proposed cause of time spent in crime.

Enforcement affects conviction. Background affects enforcement and criminal time.

Trace the route that avoids arrest. Would controlling for arrest alone close it?

**Solution**

Conviction ← enforcement ← background → criminal time stays open. Enforcement lies on that route. An arrest control misses it.

### 50. Changing the target can change the required controls

> **Previous**  The path through enforcement and background factors bypasses arrest.  
> **Next**  How can we check one control against two different policy questions?  

Let \(A\) be arrest probability, \(U\) an unmeasured background factor and \(Y\) time spent in crime. Holding enforcement fixed leaves a second route.

Keep the same model but make arrest probability the explanatory variable. Enforcement is already held fixed in this diagram. That closes the enforcement-based routes, yet unobserved background still affects both arrest and criminal time directly. The arrest-to-background-to-outcome backdoor remains open.

This is why a control set is tied to a target comparison. A variable that was sufficient for the conviction question need not be sufficient for the arrest question. The dashed background box also reminds us that naming a necessary control does not make it observed. We may need another design or better measurements rather than another command in the same dataset.

Compare the two diagrams and explain the remaining route in words. We will use the same habit with school staffing and later policy applications: specify the proposed cause, trace the alternatives, and state which assumptions or data close them. A fitted comparison is useful only when its meaning is clear.

Remaining route: \(A\leftarrow U\rightarrow Y\)

A control plan is specific to the chosen explanatory variable.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=50&v=6308a1f2e409). Try an available control and trace which routes open or close.

### 51. DAG practice: conviction and arrest

> **Previous**  An unobserved factor can affect both arrest risk and time spent in crime.  
> **Next**  Why does adjusting for enforcement work for only one of the two targets?  

Return to enforcement. It affects both arrest and conviction. Background also affects arrest and time spent in crime. Keep enforcement fixed.

In the law-and-order model, hold enforcement fixed. Which backdoor route from arrest probability to criminal time remains open? Explain why the same enforcement adjustment can be enough for the drawn conviction comparison but insufficient for arrest.

Name the target comparison first. Trace each route through the relevant variables and say whether it is directed, blocked or open under the stated conditioning. Use the diagram controls to test your proposed explanation before opening the worked reasoning.

[Open the DAG](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&mode=class&page=51&v=6308a1f2e409). Try an available control and trace which routes open or close.

[Practice Q01.3](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=1&q=01.3)

**Practice:** In the law-and-order model, hold enforcement fixed. Which backdoor route from arrest probability to criminal time remains open? Explain why the same enforcement adjustment can be enough for the drawn conviction comparison but insufficient for arrest.

### 52. DAG practice: conviction and arrest: explanation

> **Previous**  Each comparison starts by tracing arrows into its proposed cause.  
> **Next**  How would we explain the hiring study to the ministry?  

The two targets have different incoming arrows. Check which route survives the enforcement adjustment.

For arrest, the route \(A\leftarrow U\rightarrow Y\) remains open because unobserved background affects both arrest probability and criminal time. Holding enforcement fixed does not block that route.

For conviction, every drawn backdoor starts through enforcement, so conditioning on enforcement blocks those routes in this stated graph. The result is specific to the chosen explanatory variable and assumed arrows. If the real conviction process had another unmeasured parent affecting the outcome, that control set could also be insufficient.

For arrest, the route \(A\leftarrow U\rightarrow Y\) remains open because unobserved background affects both arrest probability and criminal time. Holding enforcement fixed does not block that route. For conviction, every drawn backdoor starts through enforcement, so conditioning on enforcement blocks those routes in this stated graph. The result is specific to the chosen explanatory variable and assumed arrows. If the real conviction process had another unmeasured parent affecting the outcome, that control set could also be insufficient.

### 53. Before estimating, state what the data can answer

> **Previous**  The path from arrest through shared background remains open.  
> **Next**  What can a grant lottery tell us if some winners decline?  

A ministry wants one number. Before we fit a line, state which districts it covers and what change in staffing it is meant to describe.

Put the elements of the school study together before choosing a regression. Name the population, the teacher-hiring intervention and the score outcome. Then choose one prior district difference that could affect both staffing and learning.

Write four connected sentences for a ministry reader. First state which districts your conclusion concerns. Next define what the hiring policy changes. In the third sentence explain a possible alternative cause of the observed score pattern. Finish with evidence that would help distinguish the hiring effect from that alternative. Use the worked explanation to check that each sentence answers part of the question.

Return to the school districts. What prior difference could affect both teacher hiring and student learning?

**Practice:** Write four sentences naming the population, staffing intervention and outcome, one alternative explanation, and evidence that could address it.

**Explanation:** Our target is the specified population of school districts represented by a justified sampling design. The intervention hires comparable teachers to reduce students per teacher from 22 to 20 at fixed enrollment, with the test-score outcome defined for the same period. Prior family resources could affect both staffing choices and learning. Random allocation of a funded hiring offer, with implementation and spillovers checked, could help identify the effect of that offer.

### 54. What could make the evidence stronger?

> **Previous**  A study needs a clear policy and a way to rule out competing explanations.  
> **Next**  How do we check district records and missing values in Stata?  

A hiring grant goes to 10 of 20 eligible districts by lottery. Two winners decline to hire.

Keep districts in their original lottery groups. What policy are we comparing?

Would dropping the two winners who declined preserve the lottery comparison?

**Solution**

Compare all ten winners with all ten others to study the offer. This requires a consistent offer and no effects on other districts. Dropping winners who declined can select on staffing problems.

### 55. Audit the school observations before estimating

> **Previous**  Keeping the lottery groups intact lets us study the effect of the offer.  
> **Next**  What do the school file and the Stata log establish?  

In Stata, set the working folder to the extracted data folder. Save commands in a do-file and results in a fresh log. In the count, el is the English learner percentage. The dot denotes a missing number.

Open Stata, the software we use for the course. Extract the Stata bundle and set the working folder to the extracted files. Open a new do-file, a text file containing commands you can save and run again. Start a log to keep a record of the commands and results.

Import the school file. Each row describes one district. Check the score in points, students per teacher, the English learner share in percent and district income in thousands of dollars. Summarize reports counts, averages, spread and ranges.

Count districts where the English learner share exceeds twenty percent and has a recorded value. Stata puts missing numbers above ordinary numbers. That is why the second condition requires the share to be less than the missing value, written as a dot. Close the log and save your commands. What can these checks tell us about how the districts were selected?

log using audit01.log, text

import delimited schools.csv, varnames(1) asdouble

summarize score str el income

count if el>20 & el<.

log close

**Practice:** Use schools.csv in Stata. Verify the number of districts, inspect score, str, el and income, and count districts with recorded el above 20. Save your commands and output. Explain which sampling and causal claims cannot be verified merely by these counts.

### 56. Audit the school observations before estimating: explanation

> **Previous**  The count must exclude districts with a missing English learner share.  
> **Next**  Would a credible California result apply to schools in another country?  

Check the unit of observation and the units of each variable before comparing districts.

Each of the four hundred and twenty rows represents one district. Check the units first. Scores are in test points, staffing is in students per teacher, and the share of English learners is a percentage. Income is in thousands of dollars. In one hundred and eighteen districts, more than twenty percent of students are English learners. The average score is about six hundred and fifty four point one six. The average staffing ratio is about nineteen point six four students per teacher. We can verify these summaries in the Stata log. They cannot tell us how districts were selected or what hiring more teachers would do.

Check 420 districts and 118 with a recorded English learner share above 20%. The means are 654.157 score points and 19.640 students per teacher. These summaries describe the file. They cannot tell us why districts hired.

[Practice Q01.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=1&q=01.2)

**Practice:** What did the log verify about the districts? Name one factor that could still influence both teacher hiring and scores.

**Explanation:** Prior family resources could help pay for teachers and support learning at home. A correct count cannot eliminate that alternative.

### 57. Would the result apply in a new setting?

> **Previous**  The log verifies district summaries but leaves the sampling process open.  
> **Next**  What evidence should the ministry seek before funding more teachers?  

Check credibility in the original setting and relevance to the new one.

Suppose the ministry now asks whether this California comparison should guide staffing in another country. The answer requires two separate checks. Internal validity asks whether a study identifies the claimed causal effect in its own setting. Identification means that the data and stated assumptions allow us to learn the effect we want, rather than a mixture of that effect and other influences.

External validity asks whether the result applies to the population and policy we now care about. Even a well-identified effect in California may differ elsewhere because class organization, language needs, teacher training or starting ratios differ. A result must first be credible in its original setting before we ask how well it transfers, but credibility alone does not guarantee transfer.

Use these checks to propose a local study. Specify which schools we would study, what staffing change we would evaluate and how we would measure learning. Then explain what comparison could tell us what would have happened without the change. A concrete plan is more useful than assuming a precise effect from elsewhere must apply locally. This brings us back to the ministry's decision rather than leaving the analysis at a regression table.

**Practice:** Propose a local staffing study. Name the schools or districts, policy change, learning measure, comparison and main concern.

**Explanation:** For example, study school-level learning gains after a funded reduction in the staffing ratio. Compare funded schools with schools whose lack of funding gives a credible estimate of what would otherwise have happened. If struggling schools are selected for funding, the comparison must address their different expected progress.

### 58. Write the ministry’s first paragraph

> **Previous**  Local staffing rules and student needs can affect how well results travel.  
> **Week 2**  How can we summarize earnings for workers with the same schooling?  

Use the district file you just checked. The ministry wants to know whether it should pay for more teachers.

Write one sentence identifying the unit and outcome, then one describing a feasible hiring comparison.

End with a specific piece of missing evidence and explain why it matters.

**Solution**

The file describes district averages. Compare otherwise similar districts with different staffing ratios. A grant lottery or records of the funding rule would help separate hiring from the reasons districts hire.

## Appendix

Further examples, practice and technical derivations for study after class.

### 59. Diagnose the claim

> **In class**  The funding rule could explain why some districts hired more teachers.  
> **Next**  When would a lottery help more than adding districts?  

Preview of Week 5. A statistically significant slope is unusually far from a proposed value relative to its uncertainty under the test assumptions. Does that rule out a common cause?

Suppose a report says the staffing slope is statistically significant, so hiring more teachers will raise scores by the fitted amount. Statistically significant means that a test finds the estimate unusually far from a proposed value, such as zero, under the test's assumptions. Separate that claim about the fitted slope from the claim about a hiring policy.

Pick a prior factor, such as family resources, that could affect both staffing and scores. A test of a slope does not tell us whether we have addressed that path. Rewrite the claim in two sentences. Name the fitted comparison and its units, then explain one reason the fitted amount could differ from the gain under hiring.

**Practice:** Rewrite this claim in two sentences. “A statistically significant slope proves that hiring teachers raises scores.”

**Explanation:** Districts with lower student–teacher ratios have higher fitted scores in these data. A causal staffing effect would require a defensible comparison addressing factors such as family resources and staffing responses to student needs.

### 60. What would convince you next?

> **Previous**  A test of the slope leaves possible common causes unresolved.  
> **Week 2**  How can we summarize earnings for workers with the same schooling?  

Choose new data or a new comparison to address a specific concern.

Suppose you can improve the study in one way. Adding more districts could make the estimated slope more precise. Precision means that estimates vary less across comparable samples, when the sampling conditions support that comparison. But more observations do not by themselves explain why districts chose different staffing levels.

If that choice is the main concern, a staffing offer allocated by chance could provide more useful evidence about the policy effect. A natural experiment is another possibility: an outside event or rule creates a comparison that can be argued to resemble random assignment. For example, an unexpected funding rule might alter teacher recruitment for some schools. We would still need to explain why the rule was unrelated to other changes in learning and whether it affected scores through other routes.

Choose an improvement by asking which concern it addresses. Better measurement can help us account for a relevant district difference. More districts can improve precision. A credible assignment rule can help identify a policy effect. These improvements may work together, but they do different jobs. Keeping those jobs separate will guide our model choices throughout the course.

**Practice:** Compare adding more districts with allocating a staffing offer by chance. What can each improve?

**Explanation:** More districts can improve precision if the sampling conditions are suitable. Chance allocation can support a causal comparison by making the offer unrelated to other factors before the policy. We must still check whether the offer was implemented and whether the groups were affected by other differences.

## Worked example · Who received extra teachers?

**Class slide 33**  Use the common-cause diagram again. This time a district’s starting score helps explain both hiring and later scores.

Districts with low starting scores hire more teachers. Starting scores also predict later scores. Let S denote starting scores, H hiring and Y later scores.

Which path might make hiring look harmful?

Start with the reason each district hired teachers. If low scores led to hiring and also predict later scores, compare districts with similar starting scores.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=01&slide=22&v=6308a1f2e409&study=4f759bd411f4#example)

**Next**  If more attention explains the entire gain, what does fixing attention remove?
