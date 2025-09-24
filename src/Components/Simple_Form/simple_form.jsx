import React from 'react'

const Simple_form = () => {
    const submitHandler =(e) => {
        e.preventDefault()
        console.log(e.target.name.value)
        console.log(e.target.email.value)
    }
  return (
    <div>
        <form action="" onSubmit={submitHandler}>
            <input type="text" name="name" id="" /><br />
            <input type="email" name="email" id="" /><br />
            <input type="submit" value="Submit" />
        </form>
    </div>
  )
}

export default Simple_form