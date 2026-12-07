# Part 1: Executive Decision Brief

## 1. Business Context & Analytical Models Compared

This dashboard helps music marketing managers estimate song popularity and make better promotional decisions. Two analytical models were developed. Model A uses the overall average popularity, while Model B uses the average popularity of each music genre.

The dataset was divided into 80% training and 20% testing by track ID to prevent data leakage. Both models were evaluated using the same 22,816 test track-genre records. The main purpose is to determine whether music genre can improve popularity estimation.

## 2. Performance Metrics Chosen & Why

Four main performance metrics were selected: MAE, RMSE, bias, and the percentage of predictions within 10 popularity points.

MAE measures the average absolute prediction error, while RMSE gives more weight to larger errors. Bias measures whether a model tends to overestimate or underestimate popularity. The within-10-point rate shows how often predictions are close to actual values.

All metrics were defined in the Malloy semantic model to ensure consistent calculations. MAPE was not selected because it can be misleading when popularity scores are close to zero and undefined when they equal zero.

## 3. Model Evaluation Results

| Metric | Model A | Model B |
|---|---:|---:|
| Test Count | 22,816 | 22,816 |
| MAE | 18.80 | 14.12 |
| RMSE | 22.21 | 19.21 |
| Bias | -0.12 | -0.12 |
| Within 10 Points | 28.30% | 51.90% |

Model B performed better overall. MAE decreased by 24.9%, while RMSE decreased by 13.5%. The percentage of predictions within 10 points increased by 23.6 percentage points.

At the genre level, Model B achieved lower MAE in 102 out of 114 genres. For example, the MAE of Iranian music decreased from 30.62 to 3.31. However, electro music showed a slight increase from 34.04 to 34.33. This indicates that Model B is not equally effective across all genres.

## 4. Strategic Business Recommendation

Music marketing managers should use Model B as the primary tool for initial popularity estimation. Its lower prediction errors can reduce uncertainty and support promotional planning.

However, genre should not be the only factor in marketing decisions. Other factors, such as artist reputation and audience preferences, should also be considered. The results measure estimation performance on existing data rather than future marketing success.

Managers should monitor MAE and the within-10-point rate regularly. Genres with higher prediction errors should receive further analysis before important promotional decisions are made.

# Part 2: Technical & Design Reflection

## 1. Before and After the Semantic Model

Before the improvements, the semantic model did not clearly define model performance metrics or evaluation rules. Therefore, the AI had to make assumptions about how to evaluate prediction accuracy.

After the improvements, I added access modifiers, field descriptions, agent rules, and performance measures. For example, when asking which model estimates popularity more accurately, the original model did not provide dedicated evaluation measures. The improved model could answer using the existing MAE and RMSE measures.

These changes made the results more consistent and easier to verify. Hiding unnecessary raw columns also reduced the risk of incorrect calculations.

## 2. Vega-Lite vs. React vs. Plotly

| Criteria | Vega-Lite | React | Plotly |
|---|---|---|---|
| Development time | About 5 minutes | Not recorded | Not recorded |
| Appearance | Simple and clean | Modern and flexible | Professional |
| Mouse-over | Clear tooltip | Dedicated information panel | Interactive tooltip |
| Best use | Standard charts | Customized dashboards | Interactive analysis |

All three versions use the same query, filters, and performance measures. I compared two tooltip designs and selected the one showing both models, their differences, and sample sizes.

I chose React for the final dashboard because it provides a cleaner layout and more flexibility in design. Its information panel also makes it easier to compare model performance.

## 3. Dashboard Design & A/B Feedback

I followed the five-step dashboard design framework: DECIDE, STACK, MATCH, CLARIFY, and VERIFY. The main dashboard presents important performance metrics at the top, followed by genre-level comparisons.

During my own evaluation, I found that the original filter settings sometimes displayed no data. I improved the default filters so that users could see the results immediately. I also standardized the genre order across all three versions to make comparisons easier.

Gray and green were used consistently to distinguish Model A from Model B. The tooltips provide additional information instead of simply repeating the chart values.

Due to time constraints, external A/B testing with two participants was not completed. My current preference for React is based on self-evaluation. Future user testing would help determine whether this design also supports other users' decisions effectively.