import { memo } from "react"
import { Input } from "../ui/input"

const InputItem = memo(({ placeholder, updateField, field }: { field: string, placeholder: string, updateField?: any }) => {
    return (
        <Input
            type={field}
            placeholder={placeholder}
           
            onChange={(e) => {

            }}
        />
    )
})

export default InputItem