import {calculateInvestmentResults,formatter} from '../investment.js'
export default function Results({inputToComputation}){

    const resultsData = calculateInvestmentResults(inputToComputation);
    
    console.log(resultsData);

    return <table id ="result">
        <thead id= "thead">
            <tr  id ="trow">
                <th>Year</th>
                <th>Investement Value</th>
                <th>Interest (Year)</th>
                <th>Total Interest</th>
                <th>Invested Capital</th>
            </tr>
        </thead>
        <tbody  id = "tbody">
            {resultsData.map(yearData =>{
            const total_interest = yearData.valueEndOfYear - yearData.annualInvestment*yearData.year;
            const total_amount_invested = yearData.valueEndOfYear-total_interest;
            return <tr key={yearData.year}>
                <td>{yearData.year}</td>
                <td>{formatter.format(yearData.valueEndOfYear)}</td>
                <td>{formatter.format(yearData.interest)}</td>
                <td>{formatter.format(total_interest)}</td>
                <td>{formatter.format(total_amount_invested)}</td>
            </tr>
            })}
        </tbody>
    </table>;

}

    
