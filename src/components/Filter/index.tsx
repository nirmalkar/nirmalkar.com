import React from 'react';
import type { FC } from 'react';

export interface FilterValues {
  category: string;
  sort: 'latest' | 'oldest';
}

interface Props {
  values: FilterValues;
  onChange: (values: FilterValues) => void;
}

const Filter: FC<Props> = ({ values, onChange }) => (
  <div className="filter">
    <label>
      Topic
      <select
        value={values.category}
        onChange={(event) =>
          onChange({ ...values, category: event.target.value })
        }
      >
        <option value="">All</option>
        <option value="technology">Technology</option>
        <option value="finance">Finance</option>
        <option value="travel">Travel</option>
      </select>
    </label>
    <label>
      Sort by
      <select
        value={values.sort}
        onChange={(event) =>
          onChange({
            ...values,
            sort: event.target.value as FilterValues['sort'],
          })
        }
      >
        <option value="latest">Latest</option>
        <option value="oldest">Oldest</option>
      </select>
    </label>
  </div>
);

export default Filter;
