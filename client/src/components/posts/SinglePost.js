// import Card from 'react-bootstrap/Card'
// import Row from 'react-bootstrap/Row'
// import Col from 'react-bootstrap/Col'
// import Badge from 'react-bootstrap/Badge'
// import ActionButtons from './ActionButtons'

// const SinglePost = ({ post: { _id, status, title, description, url } }) => {
// 	// Chuẩn hóa trạng thái để tránh lỗi in hoa/khác biệt
// 	const normalizedStatus = status?.toLowerCase()

// 	// Đặt border theo trạng thái
// 	const borderVariant =
// 		normalizedStatus === 'learned'
// 			? 'success'
// 			: normalizedStatus === 'learning'
// 			? 'warning'
// 			: 'danger'

// 	// Màu cho Badge (sử dụng "bg" thay cho "variant" từ Bootstrap 5 trở lên)
// 	const badgeBg =
// 		normalizedStatus === 'learned'
// 			? 'success'
// 			: normalizedStatus === 'learning'
// 			? 'warning'
// 			: 'danger'

// 	return (
// 		<Card className='shadow' border={borderVariant}>
// 			<Card.Body>
// 				<Card.Title>
// 					<Row>
// 						<Col>
// 							<p className='post-title'>{title}</p>
// 							<Badge pill bg={badgeBg}>
// 								{status}
// 							</Badge>
// 						</Col>
// 						<Col className='text-end'>
// 							<ActionButtons url={url} _id={_id} />
// 						</Col>
// 					</Row>
// 				</Card.Title>
// 				<Card.Text>{description}</Card.Text>
// 			</Card.Body>
// 		</Card>
// 	)
// }

// export default SinglePost
