import React from 'react'
import { Edit, SimpleForm, TextInput, DateInput } from 'react-admin'

const PostEdit = () => {
  return (
    <Edit title='Editer une commande'>
      <SimpleForm>
        <TextInput readOnly source='id' />
        <TextInput source='Numéro du client' />
        <TextInput multiline source='Contenu' />
        <TextInput source='Localisation'/>
        <DateInput label='Date' source='Date' />
      </SimpleForm>
    </Edit>
  )
}

export default PostEdit
