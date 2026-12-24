import React from 'react'
import { Edit, SimpleForm, TextInput } from 'react-admin'

const UserEdit = () => {
  return (
    <Edit title='Editer un utilisateur'>
      <SimpleForm>
        <TextInput readOnly source='id' />
        <TextInput source='name' />
        <TextInput source='email' />
      </SimpleForm>
    </Edit>
  )
}

export default UserEdit
