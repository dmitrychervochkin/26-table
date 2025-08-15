import { ChevronDown, Square } from "lucide-react";
import "./tableHeader.scss";

type SortDirection = "null" | "up" | "down";

interface TableHeaderProps {
    sortState: { column: number; direction: SortDirection };
    setSortState: (state: { column: number; direction: SortDirection }) => void;
}

export const TableHeader = ({ sortState, setSortState }: TableHeaderProps) => {
    const toggleSort = (index: number) => {
        if (sortState.column !== index) {
            setSortState({ column: index, direction: "down" });
        } else {
            if (sortState.direction === "null")
                setSortState({ column: index, direction: "down" });
            else if (sortState.direction === "down")
                setSortState({ column: index, direction: "up" });
            else setSortState({ column: -1, direction: "null" });
        }
    };

    const renderChevron = (index: number) => {
        if (sortState.column !== index)
            return <ChevronDown style={{ opacity: 0.3 }} />;
        if (sortState.direction === "up") return <ChevronDown />;
        if (sortState.direction === "down")
            return <ChevronDown style={{ transform: "rotate(180deg)" }} />;
    };

    return (
        <tr className="table-header">
            <th>
                <Square />
            </th>
            <th onClick={() => toggleSort(1)}>
                <div>Name {renderChevron(1)}</div>
            </th>
            <th onClick={() => toggleSort(2)}>
                <div>Phone {renderChevron(2)}</div>
            </th>
            <th onClick={() => toggleSort(3)}>
                <div>Email {renderChevron(3)}</div>
            </th>
            <th onClick={() => toggleSort(4)}>
                <div>Date {renderChevron(4)}</div>
            </th>
            <th onClick={() => toggleSort(5)}>
                <div>Score {renderChevron(5)}</div>
            </th>
            <th onClick={() => toggleSort(6)}>
                <div>Country {renderChevron(6)}</div>
            </th>
        </tr>
    );
};
