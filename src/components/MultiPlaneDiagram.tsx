import { Points } from "@react-three/drei"
import { RadialDiagram } from "./RadialDiagram/RadialDiagram"

export interface MultiPlaneDiagramProps {
	points?: number[][]
}

export const MultiPlaneDiagram = (props: MultiPlaneDiagramProps) => {




	let angleStep = props.points ? (Math.PI) / props.points.length : 0

	return <>

		{
			props.points&&props.points?.map(p => (<>
				<RadialDiagram points={}/>
			</>))
		}

	</>

}