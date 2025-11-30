
import { memo } from 'react'

function Heading({ title }: { title: string }) {

  return (
      <h1 className={"font-bold text-xl py-5"}>{ title}</h1>
  )
}

export default memo(Heading)
