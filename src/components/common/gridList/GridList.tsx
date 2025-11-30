
type TGridListProps<T>={
  records: T[],
  recordsItem: (records:T) => React.ReactNode
}
type hasId = { id: number }

const GridList = <T extends hasId>({ records, recordsItem }: TGridListProps<T>) => {

  const categories = records.length > 0 ?
    records.map((el) => recordsItem(el) )
    :
    "their is no category"
  return (
    <div className={"grid grid-cols-3 "}>{categories}</div>
    
  )
}

export default GridList
