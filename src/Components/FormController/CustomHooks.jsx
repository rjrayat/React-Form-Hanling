import React, { useState } from 'react'

const CustomHooks = (defaultValue) => {
  const [fieldValue, setFieldValue] = useState(defaultValue)
  const onChangeHandler = e =>{
    setFieldValue(e.target.value)
  }

  return [fieldValue, onChangeHandler]
}

export default CustomHooks