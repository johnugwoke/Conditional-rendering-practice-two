import React from "react"

export default function App() {
    const [messages, setMessages] = React.useState(["a", "b", "c","d"])

    function determineText() {
        if (messages.length === 0) {        {/*if we have nothing in the state. it will show us the return text*/}
            return "you're all caught up!"
           }
        else if (messages.length === 1) {    {/*BUT if we have one value in the state. it will show us the return text*/}
            return "you have 1 unread message"
          }
        else {                               {/*BUT if we have more then one value in the state. it will show us the return text*/}
            return`you have ${messages.length} unread messages`
          }
    }

    return (
        <div>
            <h1>{determineText()}</h1>
        </div>
    )
}
