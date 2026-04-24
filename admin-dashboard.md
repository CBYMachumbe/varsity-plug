Revenue Metrics
These directly measure the health of the business (R79/year subscriptions via PayFast):

Metric Why it matters Source
Active subscriptions Core revenue indicator subscription table where status = 'active'
MRR / ARR active_count × R79 / 12 vs × R79 Derived
New subscriptions / week Growth rate of paying users subscription.start_date
Churn rate expired + cancelled in period ÷ active at start subscription.status
Conversion rate Free users → Premium plan = 'premium' ÷ total users
User Growth Metrics
Metric Why it matters Source
Total registered users Top-line growth user table count
New signups per day/week Acquisition trend user.created_at (needs adding)
Free vs Premium split Monetization ratio user.plan
Profile completion rate Users who entered grades + preferences Join learner_grade + user_preference
Funnel / Engagement Metrics
These reveal where users drop off in the core flow: Register → Grades → Preferences → Compute → Upgrade

Stage Metric Source
Step 1 Users who registered user count
Step 2 Users with grades entered learner_grade distinct learner_id
Step 3 Users with preferences set user_preference count
Step 4 Users who ran a computation learner_computed_courses count
Step 5 Users who upgraded to premium user.plan = 'premium'
The drop-off between each step is actionable — e.g. if many users set preferences but never compute, that's a UX problem.

Product Usage Metrics
Metric Why it matters
Course computations run Core feature adoption
Stale computation rate stale = true ÷ total — measures re-engagement
Most selected interests & careers Informs content priorities
Most preferred cities Where to focus university partnerships
Average APS score distribution Understand your user's academic profile
Subscription Health
Metric Why it matters
Subscriptions expiring in next 30 days Renewal risk / retention campaigns
Revenue at risk Expiring subscriptions × R79
Expired but not renewed Lost revenue signal
What's Missing in the Current Data Model
To power these metrics properly, a few additions would be needed:

user.created_at — currently not in the schema, needed for signup trend charts
user_event log table — to track APS calculations, page views, button clicks (currently zero event tracking)
subscription.renewed_from — to distinguish new vs renewal payments
The first two are high-priority gaps. Without created_at on users and an event log, the funnel and engagement metrics can only be inferred from indirect signals like computation timestamps.

The highest-ROI dashboard would show: new signups trend + funnel drop-off + active subscriptions + churn + expiring soon. Those five panels cover user growth, product health, and revenue in one view.

Want me to build out the dashboard queries and/or the missing schema fields?
