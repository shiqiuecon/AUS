version 19.0
import delimited "prediction.csv", clear varnames(1) asdouble
keep observat score str el income
isid observat
assert _N==420
assert !missing(score,str,el,income)

* Fix the split before fitting: 280 training districts, 140 held-out districts.
* The prediction target is other districts from this historical population.
* A future-year or new-county prediction task would need a different split.
sort observat
set seed 6032027
generate double split_draw=runiform()
sort split_draw observat
generate byte training=(_n<=280)
sort observat
assert training==0 | training==1
quietly count if training
assert r(N)==280
quietly count if !training
assert r(N)==140

* These nine candidate columns are specified before inspecting held-out errors.
* Fixed products use no estimated means, scales or outcome information.
generate double staffing_sq=str^2
generate double el2=el^2
generate double income2=income^2
generate double str_el=str*el
generate double str_income=str*income
generate double el_income=el*income
local base "str el income"
local expanded "`base' staffing_sq el2 income2 str_el str_income el_income"

* Use five folds and rseed(6032027) within training only.
* Ridge uses alpha(0) and grid(200, ratio(1e-8)). Use the default lasso grid.
* Compare the same 140 unseen districts only after fixing all four fits.
