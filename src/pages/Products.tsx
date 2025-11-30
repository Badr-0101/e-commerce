
import Product from '@components/ecommerce/Product'
import { Loading } from "@components/feedback/loading"
import GridList from "@components/common/gridList/GridList"
import Heading from '@components/common/Heading'
import useProducts from '@hooks/useProducts'
function Products() {

  const {loading,error, productsFullInfo ,paramsPerfix, } = useProducts();


  
  return (
    <Loading status={loading} error={error} type='product'>
      <Heading title={`${paramsPerfix } products`}></Heading>
        <GridList records={productsFullInfo} recordsItem={(record)=><Product key={record.id} {...record} />}></GridList>
     
      </Loading>
  )
}

export default Products
