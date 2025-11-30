import Category from '@components/ecommerce/Categories'
import Heading from '@components/common/Heading';
import GridList from "@components/common/gridList/GridList"
import { Loading } from '@components/feedback/loading';
import useCategories from '@hooks/useCategories';

const Categories = () => {

  const {loading ,error, records}= useCategories()


  return (
    <Loading status={loading} error={error} >
    <Heading title='categories'></Heading>
      <GridList records={records} recordsItem= {(record)=><Category key={record.id}  {...record} />}>
          
          </GridList>
    
      </Loading>
  )
}

export default Categories
