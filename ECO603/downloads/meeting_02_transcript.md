# 02. Simple regression: estimation, units and fit

Fit a line and report what a realistic change in its predictor would imply.

## Full class

### 01. What do people with 14 years of schooling earn?

> **Week 1**  We could observe each district under only one policy. We face the same problem with workers and schooling.  
> **Next**  Where should we put the average for each group?  

Before we ask what a policy would change, how can we describe the people we observe?

Last week the ministry asked what would happen if it hired more teachers. Before we can answer a policy question, we need to describe what we see. For a small example, imagine that these six workers are our whole population. A student asks what people with fourteen years of schooling earn in a year. Find the two workers with fourteen years. One earns thirty four thousand dollars and the other earns forty two thousand. If you could give the student just one number, what would you report?

Each dot represents one worker in a population of six. This is a hypothetical example. Read years of schooling across and annual earnings up.

Select 14 years. One earns 34,000 dollars a year. The other earns 42,000.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=1&v=9f05888e8466).

**Practice:** If you report one average for this group, whose earnings should you include?

**Explanation:** Include only the two workers with 14 years. Their average is 38,000 dollars. Neither worker earns exactly that amount.

### 02. One average for each schooling level

> **Previous**  Two workers with 14 years earn different amounts. We need a way to summarize the group.  
> **Next**  What changes as we move across all three groups?  

How do we turn two dots into a single height on the graph?

Keep the two workers with fourteen years of schooling. Halfway between thirty four and forty two is thirty eight. Our best description of their average annual earnings is thirty eight thousand dollars. This is a conditional mean. Conditional means we have fixed the years of schooling. Mean means we average earnings within that group. Now do the same for the other two groups. The three averages rise from thirty to thirty eight to forty six. What pattern do you see?

At 14 years, the midpoint is \((34+42)/2=38\) thousand dollars.

A conditional mean is an average within a specified group. Here we group workers by years of schooling.

Compare the three group averages. What stays the same from one step to the next?

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=2&v=9f05888e8466).

**Practice:** A seventh worker joins the 14-year group and earns 44 thousand dollars. Which average changes?

**Explanation:** Only the 14-year average changes. It becomes \((34+42+44)/3=40\) thousand dollars.

### 03. Find the other two group averages

> **Previous**  The average for 14 years is 38 thousand dollars, halfway between the two earnings.  
> **Next**  What does the rise in earnings amount to per year of schooling?  

Keep annual earnings in thousands of dollars. Start with the individual dots.

At 12 years the earnings are 28 and 32. At 14 they are 34 and 42. At 16 they are 42 and 50.

Calculate the three averages. How many years separate neighboring groups? How much do their average earnings differ?

Years | Earnings 1 | Earnings 2 | Mean earnings
--- | --- | --- | ---
12 | 28 | 32 | ?
14 | 34 | 42 | 38
16 | 42 | 50 | ?

**Solution**

Years | Earnings 1 | Earnings 2 | Mean earnings
--- | --- | --- | ---
12 | 28 | 32 | 30
14 | 34 | 42 | 38
16 | 42 | 50 | 46

The averages are 30, 38 and 46. Each step spans two years of schooling and 8,000 dollars of annual earnings.

### 04. How much more per year of schooling?

> **Previous**  Each step is two years of schooling and 8,000 dollars in average annual earnings.  
> **Next**  What if the next two years brought a smaller increase?  

The first two group averages differ by 8,000 dollars. Is that the difference for one year?

Look at the first two averages. Schooling rises from twelve to fourteen years. Average annual earnings rise from thirty to thirty eight thousand dollars. Is that eight thousand dollars per year of schooling? Count the steps along the horizontal axis. There are two. Divide eight thousand by two. The slope is four thousand dollars of additional annual earnings per extra year of schooling. Try the next pair. The slope is the same, so a straight line passes through all three averages.

Across the graph we move \(14-12=2\) years. Up the graph we move \(38-30=8\) thousand dollars.

The slope is the rise divided by the run. Here \(\dfrac{38-30}{14-12}=4\) thousand dollars per year of schooling.

The next two groups give the same slope. One straight line passes through all three means.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=4&v=9f05888e8466).

**Practice:** Use just the groups at 12 and 16 years. Would you draw a different line?

**Explanation:** No. The slope is \((46-30)/(16-12)=4\). This compares group averages. We have not changed anyone’s schooling.

### 05. When would a straight line miss a group?

> **Previous**  The slope compares average annual earnings per extra year of schooling.  
> **Next**  How would we predict earnings between the observed groups?  

Change one fact for this exercise. Suppose the 16-year group averages 43 instead of 46.

The average at 12 years is still 30 and the average at 14 is still 38. Earnings are in thousands.

Calculate the two slopes. Would a straight line still describe all three group means exactly?

**Solution**

The first slope is 4 and the second is 2.5. A straight line can summarize this pattern, but no single slope gets all three means right. Restore 46 for the next example.

### 06. What could the line tell us at 13 years?

> **Previous**  A straight line describes all group means exactly only when the slopes agree.  
> **Next**  How can we write the same line from two different starting points?  

Return to our original six workers. No one has exactly 13 years of schooling.

Start at twelve years of schooling, where the line gives thirty thousand dollars. Move one year to the right. The line goes up by four thousand dollars. What would it predict at thirteen years? Thirty four thousand. Nobody in our small population has thirteen years of schooling. The line fills in a value between observed groups. We call this interpolation. That prediction comes from assuming a straight line between the groups. It is not another observed average.

At 12 years the average is 30 thousand dollars. One step to the right adds 4, giving \(30+4=34\).

Interpolation uses a model to fill in a value between observed groups. Here we assume a straight line between them.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=6&v=9f05888e8466).

**Practice:** At 15 years, is 42 thousand dollars a group average in these data?

**Explanation:** It is a prediction halfway between 38 and 46. No one in the example has 15 years of schooling.

### 07. Where does the line start?

> **Previous**  A prediction between groups depends on the shape we chose for the line.  
> **Next**  Which parts of the picture do the letters stand for?  

At 12 years the line gives 30. How far down does the line go if we follow it back to zero? Let \(X\) count years of schooling. Earnings are in thousands of dollars.

Let's write the line we just drew. We measure earnings in thousands of dollars. Use the letter X for years of schooling. Start with thirty and add four for every year beyond twelve. Expanding the brackets gives minus eighteen plus four times X. The intercept is the height of the line when X is zero. Would we predict negative earnings for a person with no schooling? Zero is far outside our data. Here the intercept positions the line. The point at twelve years is much more useful.

Use a familiar point. Start at 30 and add 4 for each year beyond 12. The line gives \(30+4(X-12)\).

Expand the brackets. Since \(30-48=-18\), the same line gives \(-18+4X\).

The intercept is the height at \(X=0\). Extending the line outside the observed range is extrapolation.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=7&v=9f05888e8466).

**Practice:** Does the negative intercept tell us that a worker without schooling loses 18,000 dollars a year?

**Explanation:** No. The observed range is 12 to 16 years. Zero is far outside that range. The intercept fixes the line’s position.

### 08. Make the first regression model explicit

> **Previous**  The slope is 4 and the intercept is −18. The prediction at 12 years is easier to interpret.  
> **Next**  How do we measure the part the line misses for one worker?  

Why does a worker earn 42 when the line says 38? Simple linear regression separates a straight line for one input from an individual gap. All earnings here are in thousands of dollars.

Our line goes through the group averages. How can it describe a worker who earns more than the average? We need a way to keep track of the difference.

Pick the worker earning forty two thousand dollars. The small letter i identifies this worker. Y is annual earnings in thousands of dollars. X is years of schooling, our one explanatory variable, or regressor.

Read beta zero as the intercept. It sets the height at zero years, well outside these groups. Beta one is the slope. Each additional year raises the height of the line by four thousand dollars.

The error is the part of this worker’s earnings left over after subtracting the height of the line. Adding it back gives actual earnings. This is our simple linear regression model.

At fourteen years, the line gives thirty eight. The worker earns forty two. The gap is four thousand dollars. The number four appears twice. Which four would change if we chose the other worker at fourteen years?

For worker \(i\), the outcome \(Y_i\) is earnings. The input \(X_i\), also called a regressor, is years of schooling.

Read \(\beta\) as beta. The intercept is \(\beta_0=-18\). The slope is \(\beta_1=4\) per year.

Add the error \(u_i\) to the line to recover actual earnings. \(Y_i=\underbrace{\beta_0+\beta_1X_i}_{\text{line}}+u_i\)

At 14 years, \(42=-18+4(14)+4\). Which 4 is the slope?

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=8&v=9f05888e8466).

**Practice:** Choose worker C, earning 34. Which 4 changes?

**Explanation:** The slope stays at 4 thousand dollars per year. The error is now \(34-38=-4\) thousand dollars. The worker changed. The group comparison stayed the same.

### 09. Why are the two errors different?

> **Previous**  An individual outcome equals the height of the population line plus an individual error.  
> **Next**  Do equally accurate group means imply equally small individual errors?  

Choose a worker and read the vertical gap. Keep earnings in thousands of dollars.

Find the worker who earns forty two thousand dollars. At fourteen years of schooling, the population line gives thirty eight thousand. Subtract the height of the line from the observed earnings. The error is positive four, or four thousand dollars above the line. Now choose the other worker at fourteen years. The error is negative four. A negative error means earnings below the line. It does not mean that somebody entered the data incorrectly. What happens when you average these two errors?

At 14 years the line gives 38. The higher earner in that group has error \(u_i=42-38=+4\).

The other worker has error \(34-38=-4\). The sign tells us which side of the line the worker is on.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=9&v=9f05888e8466).

**Practice:** Do the two errors cancel? Does that make each worker’s earnings predictable?

**Explanation:** The two errors average zero. Knowing the group average alone leaves a 4,000 dollar gap for each worker.

### 10. Can two groups have different spreads?

> **Previous**  Errors above the line are positive. Errors below it are negative.  
> **Next**  Can errors cancel overall while the line misses whole groups?  

Use the original six workers. Both the 12-year and the 16-year groups have two members.

At 12 years the line is at 30 and earnings are 28 and 32. At 16 years it is at 46 and earnings are 42 and 50.

Find four errors. Which group has the larger misses? What is the average error in each?

**Solution**

The errors are −2 and +2 at 12 years and −4 and +4 at 16 years. Both averages are zero. Larger misses at 16 years still cancel.

### 11. Does an average error of zero settle it?

> **Previous**  The errors average zero in each group even though one group has larger misses.  
> **Next**  Which groups does the tilted line miss, and in which direction?  

At a given schooling level \(x\), does the line give the group mean? Check the errors within that group.

At fourteen years the two errors average zero. Check twelve and sixteen years separately. At each level, the line passes through the group average. Now tilt the line through the middle point. The errors still average zero across all six workers, but the new line misses two group averages. This is why the vertical bar matters. Read it as given. A zero conditional mean requires the error to average zero at each schooling level. A zero overall average is a weaker statement.

\(E\) means population average. The bar in \(E[u\mid X=14]=0\) reads “given.” Here \((-4+4)/2=0\).

Try slope 2 through the point \((14,38)\). The three group errors average \(-4,0,+4\). They cancel only when pooled.

If \(E[u\mid X=x]=0\) at every observed level, then \(E[Y\mid X=x]=\beta_0+\beta_1x\). An overall average of zero is too weak.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=11&v=9f05888e8466).

**Practice:** The line with slope 2 still passes through the middle mean. How far off is it at 16 years?

**Explanation:** It predicts \(38+2(16-14)=42\). The actual mean is 46, so the group error averages \(+4\) thousand dollars.

### 12. Test the assumption group by group

> **Previous**  A zero mean error within every group is stronger than a zero mean error overall.  
> **Next**  What happens when we see only one worker at each schooling level?  

Keep the tilted line through 38 at 14 years. Its slope is 2. Each group has two workers.

At 12, 14 and 16 years the group means are 30, 38 and 46. Use \(38+2(X-14)\) for the predicted levels.

Calculate the three predicted levels. What does the overall average error hide?

**Solution**

The levels are 34, 38 and 42. This line overpredicts by 4 at 12 years and underpredicts by 4 at 16. A zero overall error hides both misses.

### 13. What can we learn from just three workers?

> **Previous**  A line can get the overall average right and miss the averages within groups.  
> **Next**  Why can the same worker have two different gaps?  

Last week the sample depended on which cards we drew. Here, hide one worker at each schooling level. Will a fitted line through this smaller sample still give 38 at 14 years?

In real work, we rarely observe a whole population. Suppose our sample contains only the three highlighted workers. We need a line that we can calculate from those three observations. The fitted line is the line we estimate using our sample. For now, take the blue line as given. Later we will choose it by measuring how far it misses the points. A hat over a coefficient means we estimated it. At fourteen years the fitted value is forty thousand dollars. How does that compare with the population average?

Keep earnings of 28, 42 and 50. The blue line uses only these three workers.

A hat marks an estimate. Our rule for calculating estimates is the estimator. Here the fitted line is \(\widehat Y_i=\widehat\beta_0+\widehat\beta_1X_i=-37+5.5X_i\).

At 14 years, \(-37+5.5(14)=40\). The population line gives 38. Other samples can give different fits.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=13&v=9f05888e8466).

**Practice:** Which part is an estimate and which part is the rule for finding it?

**Explanation:** The value 5.5 is our sample estimate of the slope. The calculation rule is called an estimator. Soon we will build that rule by comparing the squared gaps.

### 14. A population conditional mean is different from a fitted sample line

> **Previous**  The fitted line uses observed data and can differ from the population line.  
> **Next**  Can we use this slope to predict the effect of an extra year in school?  

Keep one worker fixed. Which line are we measuring from?

Keep your eye on the same worker earning forty two thousand dollars. First compare that worker with the population line. The gap is four thousand dollars. Now compare the very same worker with the fitted sample line. The gap is two thousand dollars. This second gap is called a residual. Only the reference line changed. In a real dataset we can calculate the residual. We usually cannot calculate the population error because we do not know the true population line.

Population error \(u_i=42-38=4\). This gap uses the population line.

Sample residual \(e_i=Y_i-\widehat Y_i=42-40=2\). This gap uses the fitted line.

We can compute the residual from data. The population coefficients, called parameters, are usually unknown.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=14&v=9f05888e8466).

**Practice:** Our data include the worker earning 50 at 16 years. Find the residual and the population error.

**Explanation:** The fit is \(-37+5.5(16)=51\). The residual is \(50-51=-1\). The population error is \(50-46=4\). Even their signs can differ.

### 15. Would staying in school another year raise pay?

> **Previous**  A residual uses the fitted line. Finding the error also requires the population line.  
> **Next**  If two districts have the same staffing, must they have the same score?  

The line compares different workers. A causal question compares two schooling choices for the same person.

Would an extra year of school raise this worker's annual earnings by four thousand dollars? The line compares different people. The policy question asks about the same person under two schooling choices. Recall the graph from last week. Suppose family resources help pay for school and also open doors to better jobs. Then resources give us another path from schooling to earnings. We could see a positive slope even if more schooling changed nobody's pay. Keep that distinction in mind when we return to the ministry.

People with another year of schooling have 4,000 dollars more in annual earnings on our population line.

Suppose family resources help pay for school and also help a worker find a better job.

This common cause can create a positive slope even if schooling has no effect on earnings.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=15&v=9f05888e8466).

**Practice:** If resources were the only common cause, what comparison would address this path?

**Explanation:** Compare workers with the same prior resources and different schooling where both choices occur. A causal claim still depends on the graph, the intervention and the comparisons the data support.

### 16. Which average does the line describe?

> **Previous**  A descriptive slope can mix the effect we want with differences in family resources.  
> **Next**  Which district columns should enter the first fit?  

Switch from workers to districts. Keep the input fixed as we did for schooling. Which average score would a line have to match at this staffing ratio?

At twenty students per teacher, suppose the only two possible scores are sixty and eighty, each equally likely. Their average is seventy. This is a conditional mean because we have fixed the staffing ratio. Could we observe a score of eighty even if our model gets that mean exactly right? Yes. An individual outcome can differ from its group average.

At \(X=20\) students per teacher, scores \(Y=60\) and \(Y=80\) are equally likely.

Here \(E[Y\mid X=20]=70\). The line can get the average right and still miss both districts.

[Try the quick check](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=16&v=9f05888e8466).

**Practice:** If the true conditional mean is 70, what does an observed score of 80 imply?

**Explanation:** The outcome is 10 points above its group mean. One observation does not establish a mistake in the mean model.

### 17. Inspect variables before running the model

> **Previous**  A district can score above the group mean even when the line describes that mean exactly.  
> **Next**  Could we estimate a slope if all districts had the same staffing ratio?  

Now use the actual California districts. What do the columns measure?

Before fitting the model, inspect what each column records. summarize reports the number of nonmissing observations, the mean, the standard deviation, and the smallest and largest values. The mean is the arithmetic average. The standard deviation describes how far values typically spread around that mean, in the variable's own units. It describes differences across districts, not uncertainty about a regression coefficient.

Check that score is a score in points, str is students per teacher and el is a percentage rather than a fraction. Then run the first regression. regress names the outcome first and the regressors afterward. This lesson focuses on the coefficients. Uncertainty options and the other regression columns will receive a systematic introduction in Meeting 05.

In Stata, run summarize score str el. Check counts, ranges and missing values before comparing districts.

score is the district test score in points. str is students per teacher. el is the percentage of English learners.

Run regress score str. The outcome comes first. The regressor follows. Save these commands in a do-file so you can repeat the analysis.

**Practice:** If el is 12, does it mean 12 percent or 0.12 percent?

**Explanation:** It means 12 percent. As a fraction that would be 0.12.

### 18. How much information is in a single value of X?

> **Previous**  We predict the score in points using the number of students per teacher.  
> **Next**  Where do the numbers for the district line come from?  

Imagine recording only districts with exactly 20 pupils per teacher.

One line is \(700-2X\). Another is \(720-3X\).

Evaluate both at 20. Which line do the data favor?

**Solution**

Both predict 660 throughout this sample. There is no variation in staffing to separate an intercept from a slope.

### 19. Where does the slope of −2.28 come from?

> **Previous**  With only one observed ratio, many slopes can give the same prediction.  
> **Next**  How do we use the staffing slope to predict a change in scores?  

Stata fitted this line to 420 districts. Read the two coefficients. Which one tells us what happens as we move to the right?

Look at the actual estimates for the four hundred and twenty districts. Find the row for students per teacher. Its coefficient is about minus two point two eight. That tells us which way the fitted score moves. One more student per teacher goes with about two point two eight fewer fitted score points. The constant is the intercept. Use both numbers at a ratio of twenty two. The fitted score is about six hundred and forty nine points. What happens if we lower the ratio to twenty?

For str the estimate is \(b_1=\widehat\beta_1=-2.279808\). One more student per teacher goes with about 2.28 fewer fitted score points.

For the constant, \(b_0=\widehat\beta_0\approx698.933\). We use \(b\) as shorthand for an estimated coefficient.

At 22 students per teacher, \(\widehat Y=698.933-2.279808(22)\approx648.78\) points.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=19&v=9f05888e8466).

**Practice:** Which part of the line changes the fitted score as you move from 22 to 20 students per teacher?

**Explanation:** The intercept is the same at both ratios. Only the term that multiplies the staffing ratio changes.

### 20. A slope is a change with units

> **Previous**  Stata gives a fitted slope of about −2.28 score points per additional student per teacher.  
> **Next**  How can we make the intercept meaningful for a school board?  

The triangle \(\Delta\) means final minus initial. Move from 22 to 20 students per teacher. Does the fitted score rise or fall?

Suppose the ministry cuts the ratio from twenty two students per teacher to twenty. Which number comes first in the subtraction? Delta means change. Compute the new ratio minus the old one, so delta X is minus two. Now multiply by the slope to predict the change in score.

Here the slope is about minus 2.280 score points per additional student per teacher. Moving from 22 to 20 gives delta X equal to minus two. Multiplying the two negative numbers gives about 4.56 more fitted score points. On the graph we move left and up.

Check the units and the target. The result compares two positions on the fitted line in score points. A claim about what a hiring policy would do needs the causal comparison developed earlier. Try the three-unit increase in the question, then check the explanation.

Change in the ratio
\(\Delta X=20-22=-2\)

Fitted score change
\(b_1\Delta X\approx(-2.28)(-2)=4.56\)

The fitted score rises from 648.78 to 653.34 points. Moving left on this line takes us up.

A hiring effect requires a credible comparison of the same districts under different staffing policies.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=20&v=9f05888e8466).

**Practice:** Use the same slope to calculate the fitted score change when the ratio rises from 20 to 23.

**Explanation:** The change in the ratio is +3. The fitted score change is 3×(−2.279808), about −6.84 score points. Moving right along the downward-sloping line lowers its fitted score.

### 21. When is the intercept useful?

> **Previous**  Multiply the slope by the new ratio minus the old one.  
> **Next**  Why does a lower staffing ratio raise the score on this line?  

For a new example, use the fitted line \(710-2.5X\) for ratios between 16 and 24 students per teacher.

Evaluate the prediction at \(X=20\) and rewrite the line using \(X-20\).

Which intercept would help a school board read the result?

**Solution**

The same line is \(660-2.5(X-20)\). Its intercept is the prediction at 20. The original intercept describes a ratio far outside the observed range.

### 22. Which change has a positive sign?

> **Previous**  Measuring the ratio relative to 20 makes the intercept the fit at 20.  
> **Next**  How does tilting the line change the fit across districts?  

Keep the example slope of \(-2.5\). Reduce the ratio from 22 students per teacher to 20.

Write the change as final value minus initial value.

Compute the difference by multiplying, then check it using both predictions.

**Solution**

The change is \(-2\). The fitted gain is \((-2.5)(-2)=5\) points. Predictions rise from 655 to 660.

### 23. Choose a line by its errors

> **Previous**  A negative slope times a negative change gives a positive fitted gain.  
> **Next**  Why square the gaps when comparing two lines?  

A residual is a vertical miss from our fitted line. Opposite misses can cancel. Ordinary least squares (OLS) chooses the line with the smallest sum of squared residuals (SSR).

Tilt the line. Which slope fits the districts best? The graph reports S S R, the sum of squared residuals. For each district, subtract the fitted score from the observed score. Square the difference and add the squares across all districts.

A residual of four contributes sixteen. Minus two contributes four. Both misses count. For each slope, the line through the sample averages gives the smallest sum. Ordinary least squares chooses the slope that makes this sum as small as possible.

**Practice:** Compare a flat line with the fitted slope. Which one has smaller SSR?

**Explanation:** The slope near −2.28 wins. Both lines pass through the sample averages, but the falling line follows the pattern in the dots.

### 24. Why square the vertical gaps?

> **Previous**  Least squares chooses the line with the smallest sum of squared residuals.  
> **Next**  How can we read a district’s residual from the graph?  

Two candidate lines give residuals of \((3,-3)\) and \((1,-1)\) at the same two observations.

Adding the signed gaps gives zero in either case.

Which line has the smaller sum of squares? How much does one large gap matter?

**Solution**

The sums are 18 and 2. Tripling a gap multiplies its squared contribution by nine. A single large miss can therefore influence the fit.

### 25. Follow one residual

> **Previous**  Squaring prevents positive and negative gaps from canceling.  
> **Next**  How far should we shift a line up or down for a given slope?  

For one district, compare the observed score with the score on the line.

Choose one district with the graph control. Its dot is the observed score. To find its fitted score, move vertically to the line while keeping the same ratio on the horizontal axis. The distance from the fitted score to the observed score is the residual introduced in our equation.

Predict its sign before revealing the segment. A dot above the line has a positive residual because the observed score is higher than the fit. A dot below the line has a negative residual. For example, an observed score of 670 and a fitted score of 665 give a residual of +5 points. Its squared contribution to the OLS loss is 25 squared score points. These numbers illustrate the calculation. The plotted district uses its actual data.

Now choose another district and repeat the steps. The same rule applies to every dot, and OLS adds all the squared contributions. This connects the graph to the formula \(e_i\)=\(Y_i\)−\(\widehat Y_i\). It also shows why a residual is a prediction difference for one observation, rather than the effect of changing staffing. We can now ask how all the observations combine to determine the slope.

### 26. How can we improve a candidate intercept?

> **Previous**  A dot above the line has a positive residual and one below has a negative one.  
> **Next**  Why did the sample line for three workers have slope 5.5?  

Keep the tilt fixed and slide the line up or down. Call the current residuals \(e_i\), with average \(\bar e\). Raise each prediction by \(a\).

The new gap is \(e_i-a\). Its square is \(e_i^2-2ae_i+a^2\). With \(n\) observations, the old gaps add to \(n\bar e\).

Sum over the \(n\) observations and compare with the old loss.

**Solution**

The change is \(na^2-2na\bar e=n(a-\bar e)^2-n\bar e^2\). The best move is \(a=\bar e\). The new gaps sum to zero.

### 27. Which line fits the three sampled workers best?

> **Previous**  Shifting the line by the average residual makes the residuals sum to zero.  
> **Next**  Which observations pull a fitted slope down?  

Recall the sample with earnings of 28, 42 and 50. We can now explain its blue line.

Can we recover the blue line for our three workers? The sample averages are fourteen years and forty thousand dollars. For each slope, put the line through that point. Try a slope of four. The three residuals are minus four, two and two. Square them and add. The total is twenty four. Now try five and a half. The residuals are minus one, two and minus one. The total drops to six. Can you do any better? We need a rule that checks every possible slope.

Keep each line through the sample averages. At 14 years the fitted value is 40.

Try slope 4. The squared gaps add to \((-4)^2+2^2+2^2=24\).

At slope 5.5, the same sum is \((-1)^2+2^2+(-1)^2=6\). Smaller is better.

[Try the interactive graph](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&mode=class&page=27&v=9f05888e8466).

**Practice:** Compare slopes 5 and 6 with 5.5. Which wins? Recover its intercept.

**Explanation:** Slopes 5 and 6 each give 8. The best slope is 5.5 and its intercept is \(40-5.5(14)=-37\). We next show why no other slope does better.

### 28. Calculate the OLS slope from the data

> **Previous**  A smaller sum of squared residuals gives a better fit to the same three workers.  
> **Next**  What remains to minimize once we choose the intercept?  

We found a slope of 5.5 by trying lines. Can one calculation give us that slope? A bar marks an average. \(\sum_i\) means add over the workers.

We tried several slopes. Here is a calculation that finds the best one without guessing. Stay with the same three workers.

Center each variable. That means subtract its average. The first worker has two fewer years of schooling than average and earns twelve thousand dollars less than average.

Multiply those two negative gaps. We get positive twenty four. The middle worker contributes zero and the last contributes twenty. Together that gives forty four. Now divide by the sum of squared schooling gaps. Four plus zero plus four gives eight. The slope is five and a half thousand dollars per year.

Find the intercept by making the line pass through the two averages. Forty minus five and a half times fourteen gives negative thirty seven.

What if everyone had fourteen years of schooling? The denominator would be zero. With no horizontal spread, many different slopes could pass through the one group average. Next, we will see why this rule minimizes the sum of squared misses.

Center each value by subtracting its mean. Schooling gaps are \((-2,0,2)\). Earnings gaps are \((-12,2,10)\).

Multiply within each row. Divide the total by the sum of squared schooling gaps. \(b_1=\frac{\sum_i(X_i-\bar X)(Y_i-\bar Y)}{\sum_i(X_i-\bar X)^2}=\frac{44}{8}=5.5\)

Put the line through the averages. \(b_0=\bar Y-b_1\bar X=40-5.5(14)=-37\)

If all workers had the same schooling, every input gap would be zero. We could estimate a mean, but the data would give us no slope.

**Practice:** Suppose the last worker earned 54 instead of 50. Predict the direction of the slope change, then check it.

**Explanation:** The last worker is above average in schooling. Raising earnings there makes the slope steeper. The numerator rises by \(2(54-50)=8\) because centered schooling sums to zero. The slope becomes \(52/8=6.5\). As another check, replace schooling by a zero-or-one indicator. With an intercept and both groups present, the fitted heights equal the two group averages. Their difference, group 1 minus group 0, is the slope.

### 29. What is left after choosing the intercept?

> **Previous**  Districts above one mean and below the other contribute negative products.  
> **Next**  Can a shift or a tilt improve our line for the three workers?  

For a candidate slope \(b\), choose the intercept \(\bar Y-b\bar X\).

Center each variable by subtracting its mean. Write \(x_i=X_i-\bar X\) and \(y_i=Y_i-\bar Y\). The prediction is \(\bar Y+b(X_i-\bar X)\).

Subtract the fitted value from \(Y_i\). Which part still depends on \(b\)?

**Solution**

The gap is \(y_i-bx_i\). The loss is \(\sum_i y_i^2-2b\sum_i x_i y_i+b^2\sum_i x_i^2\). Only the last two terms affect the best slope.

### 30. Can we spot a better line without calculus?

> **Previous**  Subtracting the means lets us write the loss in terms of the slope alone.  
> **Next**  Which two checks must the best line satisfy?  

Return to the three sampled workers. Their fitted earnings are 29, 40 and 51 thousand dollars. The gaps are \(-1,2,-1\).

Our line predicts a thousand dollars too much for the first and last workers. For the middle worker, it predicts two thousand dollars too little. Can we do better? Move every prediction up by one thousand dollars. The first and last misses get bigger. The sum of squared gaps rises from six to nine. Now keep the middle prediction at forty and raise the slope to six. This brings the line right through the first worker. What happens at the other end? Add up the squares before you decide whether the tilt helps. How could we check every possible change?

Raise every prediction by 1. The new gaps are \(-2,1,-2\). Their squares add to 9 instead of 6.

Try a tilt around the middle worker. A slope of 6 gives 28, 40 and 52. The new gaps are \(0,2,-2\).

**Practice:** What is the loss after this tilt? Does trying two changes prove we found the best line?

**Explanation:** The squared gaps add to 8. Neither change helped, but we still need a check that covers all possible shifts and tilts.

### 31. The normal equations explain the slope formula

> **Previous**  In our test, both changes made the sum of squared gaps larger.  
> **Next**  How can we show that just one slope minimizes the loss?  

The normal equations check shift and tilt. A partial derivative (\(\partial\)) measures how fast the loss changes when we vary one coefficient and fix the other. Both rates are zero at the minimum. Write the residual as \(\hat u_i=e_i\).

Let S be the sum of squared residuals. A derivative measures how this loss changes as one coefficient moves slightly, holding the other fixed. At the minimum each derivative is zero.

Differentiating with respect to the intercept gives a zero sum of residuals. Differentiating with respect to the slope gives a zero sum of X times the residual. The first condition implies the line passes through the sample means.

Substitute that intercept into each residual. We get centered Y minus the slope times centered X. Because the residuals sum to zero, we can subtract the mean of X from every X in the second condition.

Move the slope term to the other side and divide by the sum of squared deviations of X. We need variation in X for this division. These two checks describe how we fitted the line. They cannot establish a causal effect.

Loss
\(S(b_0,b_1)=\sum_i(Y_i-b_0-b_1 X_i)^2\)

Shift the line. Residuals must sum to zero.
\(\dfrac{\partial S}{\partial b_0}=-2\sum_i\widehat u_i=0\)

Tilt the line. The weighted gaps must also balance.
\(\dfrac{\partial S}{\partial b_1}=-2\sum_i X_i\widehat u_i=0\)

Intercept
\(b_0=\overline Y-b_1\overline X\)

Substitution  \(0=\sum_i (X_i-\bar X)[(Y_i-\bar Y)-b_1(X_i-\bar X)]\)

Slope
\(b_1=\dfrac{\sum_i(X_i-\overline X)(Y_i-\overline Y)}{\sum_i(X_i-\overline X)^2}\)

**Practice:** If the residuals add to zero, could changing the slope still improve the fit? Which sum would you check?

**Explanation:** Yes. Shifting the line has been checked. To check a tilt, calculate \(\sum_i X_i\widehat u_i\). A nonzero value means a small change in the slope can lower the loss.

### 32. Where is the bottom of the squared loss?

> **Previous**  The residuals and their products with the input each sum to zero.  
> **Next**  How do we fit a line to three pairs of numbers by hand?  

Write \(A=\sum_i x_i^2>0\) and \(B=\sum_i x_i y_i\) for the centered values.

The part depending on the slope is \(Ab^2-2Bb\).

Complete the square by adding and subtracting \(B^2/A\).

**Solution**

We get \(A(b-B/A)^2-B^2/A\). The squared part is smallest at \(b=B/A\). Positive variation in \(X\) makes the minimum unique.

### 33. Fit a line through three observations

> **Previous**  When the inputs vary, completing the square gives a unique best slope.  
> **Next**  Can the best line miss every observed point?  

Try a small example before returning to district data. Use the pairs \((1,2)\), \((2,3)\) and \((3,5)\). Their means are \(2\) and \(10/3\).

Centered inputs are \((-1,0,1)\). Centered outcomes are \((-4/3,-1/3,5/3)\).

Add the gap products. Then square and sum the centered inputs.

Input | 1 | 2 | 3
--- | --- | --- | ---
Outcome | 2 | 3 | 5
Input gap | −1 | 0 | 1
Gap product | ? | ? | ?

**Solution**

Input | 1 | 2 | 3
--- | --- | --- | ---
Outcome | 2 | 3 | 5
Input gap | −1 | 0 | 1
Gap product | 4/3 | 0 | 5/3

The products sum to \(4/3+0+5/3=3\). Squared input gaps sum to 2. The slope is \(3/2\) and the intercept is \(10/3-(3/2)2=1/3\).

### 34. Can a line miss all three points and still fit best?

> **Previous**  For these three pairs the slope is 1.5 and the intercept is one third.  
> **Next**  Would tilting this line reduce its squared loss?  

Use the three pairs and the fitted rule \(\widehat Y=1/3+1.5X\).

Take the three observations from our smaller example.

The fitted line misses the middle outcome by one third, predicting too much.

Each outside point sits one sixth above the line, so the three signed errors cancel even though none is zero.

The fitted values are \(11/6\), \(10/3\) and \(29/6\).

At \(X=2\) the signed gap is \(3-10/3=-1/3\).

Across all rows, \(1/6-1/3+1/6=0\).

**Practice:** At the last input, does the line land above or below 5? By how much?

**Explanation:** The prediction is \(29/6\). The observation lies \(1/6\) above it.

### 35. Could a small tilt improve this line?

> **Previous**  The middle miss offsets the two outer misses in the residual sum.  
> **Next**  How do we fit a line to three districts and check the residuals?  

Check the other condition using gaps \((1/6,-1/3,1/6)\).

A change \(h\) in the slope changes the gap to \(e_i-hX_i\). Squaring adds \(-2hX_ie_i+h^2X_i^2\). Sum over the three rows.

What happens to squared loss if we add \(hX\) to the predictions?

**Solution**

\(1/6-2/3+3/6=0\). The cross term vanishes, so loss rises by \(h^2(1^2+2^2+3^2)=14h^2\) for any nonzero tilt with the intercept fixed.

### 36. A small calculation you can finish

> **Previous**  With the intercept fixed, any tilt increases the loss for these three points.  
> **Next**  How can the two outer districts simplify the slope calculation?  

Use three constructed districts to see the formula work.

Use the three constructed districts in the question. Their staffing ratios are 18, 20 and 22, and their scores are 680, 670 and 650. Work through the slope before opening the explanation.

Find the two sample averages. Subtract each average from its observations, multiply the paired deviations and add. Divide by the sum of squared staffing deviations. Then use the mean point to get the intercept.

Pause here to finish the calculation. When you are ready, check the three points. The staffing mean is twenty. Measure each score from the average score. The paired products add to minus sixty. Divide by eight to get a slope of minus seven and a half.

Plug each ratio into your line and subtract the fitted score from the observed score. Check that the residuals sum to zero, allowing for rounding. A zero residual sum checks the least-squares calculation. It cannot check whether staffing is related to the unobserved population error.

**Practice:** Find the slope, intercept, fitted scores and residuals for X=(18,20,22) and Y=(680,670,650).

**Explanation:** \(\bar X=20\), \(\bar Y=666\tfrac23\). The centered cross-products sum to \(-60\), the squared deviations of X to \(8\). Hence \(b_1=-60/8=-7.5\). \(b_0=816\tfrac23\). Fitted scores are 681⅔, 666⅔ and 651⅔. Residuals are −1⅔, +3⅓ and −1⅔. They sum to zero.

### 37. Repeat the calculation in score points

> **Previous**  The three staffing ratios and scores give a downward slope.  
> **Next**  Before comparing two variables, how do we measure the spread of one?  

Check the same three districts without rounding. Ratios are \((18,20,22)\) and scores are \((680,670,650)\).

The input gaps are \((-2,0,2)\). The score mean is \(2000/3\).

Using opposite input gaps, simplify the numerator before rounding.

Pupils per teacher | 18 | 20 | 22
--- | --- | --- | ---
Score | 680 | 670 | 650
Squared input gap | ? | ? | ?

**Solution**

Pupils per teacher | 18 | 20 | 22
--- | --- | --- | ---
Score | 680 | 670 | 650
Squared input gap | 4 | 0 | 4

The numerator is \(2(650-680)=-60\). The denominator is 8. The slope is \(-7.5\) and the line passes through \((20,2000/3)\).

### 38. How far from the average is a typical observation?

> **Previous**  The middle ratio equals the mean, so its product contributes zero.  
> **Next**  What does averaging two deviations multiplied together tell us about the errors?  

Return to the two workers with 14 years of schooling. Their earnings are 34 and 42 thousand dollars. Give each equal weight.

Before we ask how two variables move together, how much does one vary on its own? Think of the two workers with fourteen years of schooling. Their mean earnings are thirty eight thousand dollars. One earns four thousand less, the other four thousand more. In thousands, the squared gaps are both sixteen. Their average is the population variance for this group. To return to thousands of dollars, take the square root. That gives a standard deviation of four, or four thousand dollars.

The deviations are \(-4\) and \(4\). The population variance is the average squared deviation, \((16+16)/2=16\).

Taking the square root of the variance restores the original units. This is the standard deviation, 4 thousand dollars.

**Practice:** If we report earnings in dollars, what happens to the standard deviation? What happens to the variance?

**Explanation:** The standard deviation becomes 4,000 dollars. The variance becomes 16,000,000 squared dollars.

### 39. Zero conditional mean is stronger than zero covariance

> **Previous**  A standard deviation measures spread in the original units. We can now ask how two variables move together.  
> **Next**  What would we predict for the error at the middle input?  

Covariance averages products of deviations from two means. Exogeneity is an assumption about how an input relates to the population error. Here we ask whether the error averages zero at each input.

Variance measures spread. It is the average squared distance from a variable's mean. Covariance measures average co-movement. Subtract the two variables' means, multiply their deviations, and take the population average. Correlation divides this covariance by the two standard deviations when both are positive and finite. Its scale runs from minus one to one.

Suppose the population error has mean zero at every X. At a fixed X, multiplying that average error by X still gives zero. Averaging X times that conditional mean gives zero overall. The error also has mean zero overall, so the covariance between X and u is zero.

The converse need not hold. In the example, X is minus one, zero or one, each equally likely. The error is one third at both ends and minus two thirds in the middle. The products at the two ends cancel and the middle contributes zero. The covariance is zero even though the average error changes with X. Exogeneity names a stated restriction on the relationship between a regressor and the population error. Check the restriction your argument actually needs.

\(\operatorname{Cov}(X,u)=E[(X-EX)(u-Eu)]\).

\(E[u\mid X]=0\Rightarrow E[Xu]=E[XE(u\mid X)]=0\).

Suppose \(X=-1,0,1\) are equally likely and \(u=X^2-2/3\). At both ends the error is \(1/3\). In the middle it is \(-2/3\). The two extreme products cancel.

### 40. Does a zero covariance settle the question?

> **Previous**  Positive and negative products can cancel even when the errors follow a curve.  
> **Next**  How much of the variation in district scores does the line explain?  

Let \(X\) be equally likely to be \(-1,0,1\). Set \(u=X^2-2/3\).

List the three values of \(u\) and then the three products \(Xu\).

Average the products. Now predict \(u\) if you know \(X=0\).

Input | −1 | 0 | 1
--- | --- | --- | ---
Error | ? | ? | ?
Product | ? | ? | ?

**Solution**

Input | −1 | 0 | 1
--- | --- | --- | ---
Error | 1/3 | −2/3 | 1/3
Product | −1/3 | 0 | 1/3

The errors are \((1/3,-2/3,1/3)\) and the products average zero. Since \(E[X]=0\), covariance is zero. Yet \(E[u\mid X=0]=-2/3\).

### 41. With an intercept, fitted and residual variation add up

> **Previous**  The error at zero is negative even though the overall covariance is zero.  
> **Next**  Why do the cross terms vanish when we add the squared gaps?  

For our three districts, always predicting the mean costs 466.67 in squared gaps. The fitted line costs 16.67. R squared measures the fraction of the original loss we save.

Let S S T denote total variation around the mean. S S R is the sum of squared residuals, the loss you just changed on the graph. E S S is the explained sum of squares, measuring how much the fitted scores vary around the mean.

Each deviation from the mean equals a fitted deviation plus a residual. Square that sum. Ordinary least squares with an intercept makes the cross products add to zero. Summing leaves explained plus residual variation. R squared is therefore one minus the residual share, provided total variation is positive.

Return to our three districts. Predicting the mean for everyone gives a total sum of squares of about 466.67. Tilt the line through the mean point. Now measure the remaining vertical gaps. Their squares add to about 16.67, so the fitted line explains 450 of the original total.

Total variation
\(\mathrm{SST}=\sum_i(Y_i-\overline Y)^2\) \(\approx 466.67\)

Residual variation
\(\mathrm{SSR}=\sum_i\widehat u_i^2\) \(\approx 16.67\)

Explained variation
\(\mathrm{ESS}=\sum_i(\widehat Y_i-\overline Y)^2\) \(=450\)

With an intercept
\(\sum_i(\widehat Y_i-\overline Y)\widehat u_i=0\)

Decomposition
\(\mathrm{SST}=\mathrm{ESS}+\mathrm{SSR}\)

Share explained
\(R^2=1-\dfrac{\mathrm{SSR}}{\mathrm{SST}}\quad(\mathrm{SST}>0)\)  About \(96.4\%\) of the score variation in these three districts.

### 42. Which term disappears when we square the gaps?

> **Previous**  With an intercept, explained and residual variation add to total variation.  
> **Next**  How much variation does the fit explain for outcomes of 2, 3 and 5?  

Write \(Y_i-\bar Y=(\widehat Y_i-\bar Y)+\widehat u_i\).

In \((p+q)^2=p^2+2pq+q^2\), the middle part is the cross term. Here \(p=\hat Y_i-\bar Y\) and \(q=\hat u_i\). Substitute \(\hat Y_i=a+bX_i\).

Use both fitted residual conditions. Where did the intercept matter?

**Solution**

The cross term is \(2(a-\bar Y)\sum_i\widehat u_i+2b\sum_i X_i\widehat u_i=0\). Free choice of the intercept gave the first zero.

### 43. Rebuild the three-point fit measure

> **Previous**  Both residual conditions are needed to make the cross terms add to zero.  
> **Next**  What changes when we force the line through the origin?  

Now switch back to inputs \((1,2,3)\), outcomes \((2,3,5)\) and residuals \((1/6,-1/3,1/6)\).

Total variation is \((16+1+25)/9=14/3\).

Find residual variation and the share explained. Keep the fractions.

**Solution**

Residual variation is \((1+4+1)/36=1/6\). Explained variation is \(9/2\). Thus \(R^2=1-(1/6)/(14/3)=27/28\).

### 44. What if we force the line through zero?

> **Previous**  For these three points, the residual share is one part in 28.  
> **Next**  How does changing units affect the slope and predictions?  

Use the same three pairs. Set the intercept to zero before fitting.

Minimizing \(\sum_i(Y_i-bX_i)^2\) now gives \(b=\sum_i X_iY_i/\sum_i X_i^2\).

Compute the slope. Do the residuals still add to zero?

**Solution**

The slope is \(23/14\). The sum of residuals is \(10-6(23/14)=1/7\). The familiar centered decomposition is no longer guaranteed.

### 45. Rescaling a variable changes coefficients and preserves fitted values

> **Previous**  Without an intercept, the residuals can have a nonzero sum.  
> **Next**  How can different slopes describe the same change in study time?  

A star marks a new unit. Multiplying every input by \(c\) changes the horizontal scale. Multiplying every outcome by \(a\) changes the vertical scale. Which change affects the intercept?

Suppose staffing X is recorded in students per teacher, and define X star as c times X for a nonzero constant c. Replacing X with X star in the same regression divides its coefficient by c. Multiplying that coefficient by X star recovers the same contribution to every fitted score. For example, doubling the recorded staffing numbers halves their fitted slope.

If the outcome is multiplied by a positive scale factor a, its intercept, slopes, fitted values and residuals all scale by a. These are changes of measurement, not new economic evidence. Removing the intercept is different: it forces the fitted line through zero when X is zero. That imposes a restriction, and the centered fit decomposition need not hold. We will revisit uncertainty under rescaling after developing sampling uncertainty.

\(X^\star=cX\Rightarrow b_1^\star=b_1/c\), \(c\ne0\).

\(Y^\star=aY\Rightarrow b_0^\star=ab_0,\ b_1^\star=ab_1\), \(a>0\).

Rescaling preserves fitted values in the original units. Removing the intercept changes the model.

### 46. Does a larger coefficient mean a larger effect?

> **Previous**  Changing units preserves predictions once we convert them back.  
> **Next**  Where does Stata report the slope for all 420 districts?  

A fitted test score rises by 2 points per study hour. Let \(M\) denote minutes and \(H\) hours.

Substitute \(H=M/60\) in \(\widehat Y=10+2H\).

Now measure time in blocks of ten hours. Compare a two-hour increase.

**Solution**

The slopes are \(2/60\) per minute and 20 per block. Both give a gain of four points for two hours. Units determine the number on the slope.

### 47. Read a genuine Stata result

> **Previous**  Hours and minutes give different slopes but the same two-hour gain.  
> **Next**  How can we check the average fitted score in Stata?  

Read across the stored coefficient table e(b). The str column gives the slope. The column _cons gives the intercept. Which one do we multiply by minus two?

Stata has fitted the score line to the 420 districts. To focus on what we have learned, this display reports only the fitted coefficients. The command matrix list prints a rectangular table of numbers. e(b) is Stata's stored coefficient table. The column str refers to students per teacher. Its coefficient is minus 2.279808 score points per additional student per teacher. The _cons column is the intercept.

For a two-student reduction, the regressor change is minus two. Multiplying it by the slope gives about 4.56 additional fitted score points. This compares two locations on the fitted line, not the two potential outcomes of the same district. The complete regression output is available in the download. We introduce its uncertainty columns in Meeting 05, after explaining what repeated-sample uncertainty means.

\(\widehat\beta_1=-2.279808\) points per student per teacher

Fitted contrast: \((-2)(-2.279808)=4.559616\) points

```text
. quietly regress score str

. matrix list e(b), format(%10.6f)

e(b)[1,2]
           str       _cons
y1   -2.279808  698.932953
```

### 48. What should the fitted line predict at the mean?

> **Previous**  The staffing coefficient gives score points per additional student per teacher.  
> **Next**  How can Stata turn the staffing slope into a two-student comparison?  

After the regression, xb requests the fitted line, double stores extra precision and if e(sample) keeps the rows Stata actually used.

predict double fitted if e(sample), xb

summarize score fitted if e(sample)

Which residual condition predicts the result before you run the command?

**Solution**

Mean observed minus mean fitted is the mean residual, which is zero up to rounding. Using different samples would break this check.

### 49. Calculate the policy-sized fitted difference

> **Previous**  With an intercept, average fitted and observed scores match in the same sample.  
> **Next**  What does hiring two teachers change in a district with 440 students?  

Stata’s display command multiplies the stored slope by the change in the ratio.

The displayed Stata command uses display to multiply the saved staffing coefficient by minus two. The notation _b followed by str in brackets retrieves the coefficient on students per teacher. A change from 22 to 20 has that minus-two weight.

The result is about 4.5596 score points. The intercept cancels when we subtract the two fitted scores. Stata's lincom command, introduced with inference, can also calculate this weighted coefficient and its uncertainty.

Compare the fitted difference with the four-point causal effect in our constructed model. The first describes district data. The second followed from explicitly specified mechanisms for the same district. To use the fitted number for a hiring decision, justify the link between those observed differences and the proposed intervention.

\(\Delta X=20-22=-2\)

\(\Delta\widehat Y=\widehat\beta_1\Delta X=4.559616\) points

```text
. display %10.6f -2*_b[str]
  4.559617
```

### 50. Can this line price a particular hiring plan?

> **Previous**  The fitted gain of 4.56 points describes a comparison across districts.  
> **Next**  We measured a gain in points. How would we measure a proportional change in price?  

A district with 440 pupils adds two teachers to its current staff of 20.

Compute the ratio before and after hiring. Use the estimated slope of \(-2.279808\) score points per additional student per teacher.

Separate the fitted change from the policy effect a mayor might promise.

**Solution**

The ratio falls from 22 to 20. The fitted score rises by \((-2)(-2.279808)=4.559616\) points. Unmeasured district differences could still explain part of the relationship.

### 51. Logs provide a second measurement scale for a simple regression

> **Previous**  Adding two teachers to a staff of 20 lowers the ratio from 22 to 20.  
> **Next**  What does a log increase of 0.10 mean for a rent of 1,000?  

A price rises by the same percentage each year. How can we express that as an equal step? The natural log gives the power of \(e\approx2.718\) that returns the price.

Take a positive price. Its natural logarithm tells us which power of the number e gives that price. The number e is about two point seven one eight. Raising e to that power brings us back to the price scale.

A difference in logs is the log of a ratio. If fitted log price rises by one tenth, raise e to the power of one tenth. We get a price ratio of about one point one zero five two.

Subtract one from that ratio and multiply by one hundred. That is a rise of about ten point five two percent in the exponentiated fit. In Week Seven we ask when this also describes a change in average prices.

Before leaving this lesson, try the second practice question. Predict what changing the units will do to the slope before running the regression.

For positive prices, \(d=\log P_1-\log P_0=\log(P_1/P_0)\).

If \(d=0.10\), then \(P_1/P_0=\exp(0.10)\approx1.1052\).

Percentage change in the exponentiated fit \(=100[\exp(d)-1]\approx10.52\%\).

Week 7 asks when this also describes the arithmetic mean.

[Practice Q02.2](https://shiqiuecon.github.io/AUS/ECO603/practice.html?week=2&q=02.2)

**Practice:** What percentage rise follows a 0.10 increase in fitted log price? Then predict the staffing slope if the ratio is divided by ten, as in practice 02.2.

**Explanation:** Raising \(e\) to 0.10 gives a factor of about 1.1052, a 10.52% rise. Each new staffing unit represents ten old units, so the slope becomes about −22.80 points.

### 52. How large is a log change in currency?

> **Previous**  Exponentiating a log difference gives a price ratio.  
> **Next**  What change would exactly reverse a rent increase?  

A rent of 1,000 rises by \(0.10\) in natural log units.

First calculate the ratio \(\exp(0.10)\). Then multiply by the initial rent.

Compare the exact answer with the shortcut of adding ten percent.

**Solution**

The new rent is about 1,105.17. The shortcut gives 1,100. The gap grows as the log change gets larger.

### 53. Can the same percentage undo the increase?

> **Previous**  A log increase of 0.10 raises rent by slightly more than 10 percent.  
> **Next**  Should we model earnings in dollars or in logs?  

A rent rises by 20 percent and then falls by 20 percent.

Compare the factors \(1.2\) and \(0.8\). The second change uses a different base.

What log change would exactly undo the increase?

**Solution**

The final rent is \(0.96\) times the original. The required log change is \(-\log(1.2)\), which multiplies rent by \(1/1.2\).

### 54. Which regression would answer the client’s question?

> **Previous**  Opposite log changes cancel even though opposite percentages generally do not.  
> **Week 3**  What if we compare districts with the same income and language mix?  

One client wants a change in currency per extra year of school. Another wants a proportional change in earnings.

Sketch one model in levels and one with log earnings. Assume earnings are positive.

If a log slope is \(0.08\), what exactly changes by about 8 percent?

**Solution**

With earnings \(Y\) and years of school \(X\), use \(\widehat Y=a+bX\) for dollars and \(\widehat{\log Y}=c+dX\) for proportional changes. If \(d=0.08\), the exponentiated fit rises by \(100[\exp(0.08)-1]\approx8.33\%\) per year. A claim about mean earnings in dollars needs an additional assumption about the errors.

## Appendix

Further examples, practice and technical derivations for study after class.

### 55. Check the normal equations and fit decomposition

> **In class**  A log slope describes a proportional change after we exponentiate the fit.  
> **Next**  What can the residual checks tell us about the district regression?  

The fitting rule imposes two sample checks. Exogeneity here would require the population error to average zero at each staffing ratio. Can a sample calculation establish that?

Estimate score on str with an intercept using schools.csv. Verify that the residual sum and staffing-residual cross-product are approximately zero, reconstruct SST and SSR, and recover R squared. Explain why these numerical identities do not establish exogeneity.

State the assumptions and units alongside the calculation.

**Practice:** Estimate score on str with an intercept using schools.csv. Verify that the residual sum and staffing-residual cross-product are approximately zero, reconstruct SST and SSR, and recover R squared. Explain why these numerical identities do not establish exogeneity.

Before refitting with staffing in tens of students per teacher, predict what changes. Verify the slope, fitted scores and fit measure.

### 56. Check the normal equations and fit decomposition: explanation

> **Previous**  We can check the fit by comparing squared gaps on the same districts.  
> **Week 3**  What if we compare districts with the same income and language mix?  

Dividing the staffing ratio by 10 makes the slope −22.79808 points per ten additional students per teacher. Fitted scores and R squared stay the same.

After fitting score on staffing with an intercept, check the sum of fitted residuals and the sum of staffing times the residual. Both are close to zero at machine precision. They follow from the way the line was fitted.

Next use each district to compute a squared deviation of score from its average and a squared residual from the line. Add each set separately. Divide the sum of squared residuals by the total sum of squares. Subtract that fraction from one to get R squared, about 0.0512. Use the same districts for both sums. These calculations verify the fit. Whether staffing is related to the unobserved population error calls for a separate argument about the districts.

With an intercept, the residuals and the products of staffing with those residuals each sum to zero up to rounding. The total sum of squares is about 152,109.59. The residual sum of squares is about 144,315.48, giving R squared of 0.05124. These checks verify the fit. An assumption about teacher assignment requires separate evidence.

## Worked example · How many score points?

**Class slide 49**  Keep the units from the staffing regression. Use a rounded slope to work out a new policy change.

In this new example, a fitted line predicts a district’s score from its students per teacher. Its slope is −2 score points per additional student per teacher.

What does moving from 22 to 20 predict?

The ratio falls by two students per teacher. Multiply that change by the negative slope, and the fitted score rises by four points.

[Work through the example](https://shiqiuecon.github.io/AUS/ECO603/lesson.html?meeting=02&slide=28&v=9f05888e8466&study=4f759bd411f4#example)

**Next**  What does hiring two teachers change in a district with 440 students?
