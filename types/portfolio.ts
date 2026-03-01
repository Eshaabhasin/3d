export type NodeType = 'experience' | 'project';

export interface TimelineNode {
    id: string;
    type: NodeType;
    title: string;
    organization: string;
    coordinates: [number, number, number];
    description: string;
    tags: string[];
}

export interface PortfolioData {
    timelineNodes: TimelineNode[];
}
