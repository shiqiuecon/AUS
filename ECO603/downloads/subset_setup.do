* Begin from the original CSV order. Keep the ID for ties.
version 19.0
import delimited "schools.csv", clear varnames(1) asdouble
assert _N==420
generate int observat=_n
set seed 6032711
generate double subset_draw=runiform()
sort subset_draw observat
generate byte small_sample=(_n<=105)
