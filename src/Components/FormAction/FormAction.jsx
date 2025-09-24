
const FormAction = () => {
    const formActionHandle = (formData) => {
        console.log(formData.get('name'))
        console.log(formData.get('email'))
    }
  return (
    <div>
        <form action={formActionHandle}>
            <input type="text" name="name" id="" required placeholder="Name" /><br />
            <input type="email" name="email" id="" required placeholder="Email" /><br />
            <input type="submit" value="Submit" />
        </form>
    </div>
  )
}

export default FormAction