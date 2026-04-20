const Secondcomponent = () => {
    // here is where we declare ou variables
    let message = "I love programming"
    let age = 20
    let team = "Bayern Munich"
    let captain = "Jamal Musiala"
    let topscorer = "Harry Kane"
    let blitscurlur = "Michael Olise"

    return (
        <div>
            <h1>Understanding Variables in reactjs</h1>
            {/* Bind message variable  */}
            <h2>{message}</h2>
            {/* bind age variable  */}
            <p>Bonnie will be {age} years old next year</p>
            <h4>My bundesliga team in {team}</h4>
            <h4>Our captain is {captain}</h4>
            <h4>The team's top scorer is {topscorer} with 27 goals</h4>
            <h4>Our only blitscurler is {blitscurlur} with a curl of 97 ratimg</h4>
        </div>
    )
}
export default Secondcomponent 
