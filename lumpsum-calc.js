// this is a script that calculates the difference in total interest 
// paid for repaying in multiple lump sums with a longer term versus
// choosing a shorter term from the beginning, or paying different
// lump sum amounts at different intervals. 

// ------------- input basic information here -------------
const price_total = 3200000 // price of your property
const fraction_to_loan = 0.7 // for example, 0.7 means taking a loan of 70% the price of your property
const interest_rate = 0.0325 
const loan_term_years = 30 
const loan_term_months = 0 // added to loan_term_years * 12

// input lump sums and intervals (in months) for comparison
// for example, lump_sum_A = 60000 and interval_A = 12 means a sum of 60k 
// is paid every 12 months, excluding the first month, after interest payment. 
const lump_sum_A = 60000
const interval_A = 12
const lump_sum_B = 5000
const interval_B = 1

// if you wish to find the total interest paid for paying X amount monthly.
const monthly_payment_for_comparison_C = 14745

// ------------- basic information expanded -------------
const amount_to_loan = price_total * fraction_to_loan
const monthly_interest_rate = interest_rate / 12
const number_of_payments = loan_term_years * 12 + loan_term_months

const monthly_payment = calculate_new_monthly_payment(amount_to_loan, number_of_payments)

const amount_lost_to_interest = number_of_payments * monthly_payment - amount_to_loan

// ------------- code for comparison logic -------------
const [LS_payment_interest_A, months_A] = lump_sum_every_x_months_const_payment(lump_sum_A, interval_A, undefined, "months")
const [LS_payment_interest_B, months_B] = lump_sum_every_x_months_const_payment(lump_sum_B, interval_B, undefined, "months")
const [LS_payment_interest_C, months_C] = lump_sum_every_x_months_const_payment(0, 0, monthly_payment_for_comparison_C, "months")

comparison_A = LS_payment_interest_A.toFixed(0)
comparison_B = LS_payment_interest_B.toFixed(0)
comparison_C = LS_payment_interest_C.toFixed(0)

console.log(`total interest paid when paying in lump sums of amount ${lump_sum_A} and interval ${interval_A} over ${months_A} months: ${comparison_A}`)
console.log(`total interest paid when paying in lump sums of amount ${lump_sum_B} and interval ${interval_B} over ${months_B} months: ${comparison_B}`)
console.log(`difference between case A and case B: ${Math.abs(comparison_A - comparison_B).toFixed(0)}`)

console.log(`total interest paid when paying ${monthly_payment_for_comparison_C} each month, over ${months_C} months: ${comparison_C}`)

// ------------- function declarations -------------
function calculate_new_monthly_payment(remaining_outstanding_balance, remaining_number_of_payments) {
    const B = remaining_outstanding_balance
    const r = monthly_interest_rate
    const n = remaining_number_of_payments
    const one_plus_r_to_the_n = ( 1 + r ) ** n
    // amortization formula
    const result_monthly_payment = B * r * one_plus_r_to_the_n / ( one_plus_r_to_the_n - 1 ) 
    return result_monthly_payment
}

function calculate_new_number_of_payments(remaining_outstanding_balance, current_number_of_payments) {
    const B = remaining_outstanding_balance
    const r = monthly_interest_rate
    const M = monthly_payment
    // amoritization formula isolating n
    const n = Math.log(M / (M - B * r)) / Math.log(1 + r)
    const new_remaining_number_of_payments = Math.ceil(n)
    const new_number_of_payments = current_number_of_payments + new_remaining_number_of_payments
    return new_number_of_payments
}

// this maintains the monthly payment and shortens the loan term
function lump_sum_every_x_months_const_payment(lump_sum_amount = 0, interval = 0, monthly_payment_const = monthly_payment, RETURN) {
    let remaining_outstanding_balance = amount_to_loan
    let current_interest = 0
    let current_number_of_payments = number_of_payments
    let total_interest_paid = 0
    let n = 0
    while (remaining_outstanding_balance > 0) {
        n++
        // console.log(`month ${n}`)

        current_interest = remaining_outstanding_balance * monthly_interest_rate
        if (remaining_outstanding_balance >= monthly_payment_const) {
            remaining_outstanding_balance += -monthly_payment_const + current_interest
            total_interest_paid += current_interest
            // console.log(`current interest: ${current_interest.toFixed(0)}`)
            // console.log(`paid monthly amount of ${monthly_payment_const}`)
            // console.log(`current outstanding balance: ${remaining_outstanding_balance.toFixed(0)}`)
            // console.log(`total interest paid: ${total_interest_paid}`)
        } else {
            remaining_loan = remaining_outstanding_balance
            remaining_outstanding_balance = 0
            total_interest_paid += current_interest
            // console.log(`current interest: ${current_interest.toFixed(0)}`)
            // console.log(`paid remaining loan of ${remaining_loan}`)
            // console.log(`current outstanding balance: ${remaining_outstanding_balance.toFixed(0)}`)
            // console.log(`total interest paid: ${total_interest_paid}`)
        }

        if (interval == 0) {
            // do nothing
        } else if (n != 0 && n % interval == 0) {
            // pay lump sum on interval
            if (remaining_outstanding_balance >= lump_sum_amount) {
                remaining_outstanding_balance -= lump_sum_amount
                current_number_of_payments = calculate_new_number_of_payments(remaining_outstanding_balance, n)
                // console.log(`paid lump sum of ${lump_sum_amount}`)
                // console.log(`shortened loan term to ${current_number_of_payments}`)
            } else {
                // console.log(`paid lump sum of ${(remaining_outstanding_balance).toFixed(0)}`)
                remaining_outstanding_balance = 0
            }
        }
        // console.log("\n")
    }
    if (RETURN == "months") {
        return [total_interest_paid, n]
    }else return total_interest_paid
}

// this maintains the full loan term and reduces the monthly payment, outdated
// function lump_sum_every_x_months_const_tenor(lump_sum_amount = 0, interval = 0) {
//     let remaining_outstanding_balance = amount_to_loan
//     let current_interest = 0
//     let current_monthly_payment = monthly_payment
//     let total_interest_paid = 0
//     for (n = 0; n < number_of_payments && remaining_outstanding_balance > 0; n++) {
//         console.log(`month ${n}`)
//         if (interval == 0) {
//             //do nothing
//         } else if (n % interval == 0) {
//             if (remaining_outstanding_balance >= lump_sum_amount) {
//                 remaining_outstanding_balance -= lump_sum_amount
//                 current_monthly_payment = calculate_new_monthly_payment(remaining_outstanding_balance, number_of_payments - n)
//                 console.log(`paid lump sum of ${lump_sum_amount}`)
//                 console.log(`new monthly payment: ${current_monthly_payment.toFixed(0)}`)
//             } else {
//                 console.log(`paid lump sum of ${(lump_sum_amount - remaining_outstanding_balance).toFixed(0)}`)
//                 break;
//             }
//         }
//         current_interest = remaining_outstanding_balance * monthly_interest_rate
//         remaining_outstanding_balance = remaining_outstanding_balance - current_monthly_payment + current_interest
//         total_interest_paid += current_interest
//         console.log(`current interest: ${current_interest.toFixed(0)}`)
//         console.log(`current outstanding balance: ${remaining_outstanding_balance.toFixed(0)} \n`)
//         console.log(`total interest paid: ${total_interest_paid}`)
//     }
//     return total_interest_paid
// }
