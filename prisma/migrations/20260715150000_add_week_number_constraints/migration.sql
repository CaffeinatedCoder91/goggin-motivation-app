-- Keep all plan and review rows inside the ten-week challenge.
ALTER TABLE "WeekPlan"
ADD CONSTRAINT "WeekPlan_weekNumber_check"
CHECK ("weekNumber" BETWEEN 1 AND 10);

ALTER TABLE "WeeklyReview"
ADD CONSTRAINT "WeeklyReview_weekNumber_check"
CHECK ("weekNumber" BETWEEN 1 AND 10);
