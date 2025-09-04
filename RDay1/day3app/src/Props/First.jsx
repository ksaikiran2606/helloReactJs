import React from 'react'

const First = (props) => {
    const {name, Age, Subject} = props.myObject
  return (
    <div>
      <strong>Name : {name}</strong> <br />
      <strong>Name : {Age}</strong><br />
      <strong>Name : {Subject}</strong><br />
    </div>
  )
}

export default First
