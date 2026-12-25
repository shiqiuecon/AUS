version 19.0
clear all
set more off
set linesize 100
log using "checks.txt", text replace
import delimited "traffic.csv", clear varnames(1) asdouble
tsset month_id
foreach L in 1 4 8 {
    newey logacc trend i.month unem spdlaw beltlaw wkends, lag(`L')
    assert e(N)==108
    display "Window " `L' " slope " _b[beltlaw] " SE " _se[beltlaw]
    testparm i.month
}
import delimited "cigarettes.csv", clear varnames(1) asdouble
ivregress 2sls logq (logp=salestax), vce(robust)
lincom logp + 1
ivregress 2sls logq logincome (logp=salestax), vce(robust)
estat weakrobust, betanull(-1)
display "END_OF_CHECKS"
log close
