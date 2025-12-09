import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { feature } from 'topojson-client';
import pins from '../../data/pins.json';

import './Map.css';

const Map = () => {
  const svgRef = useRef();
  const tooltipRef = useRef(); // ✅ Declare this

  useEffect(() => {
    d3.json('/world-110m.json').then((data) => {
      const countries = feature(data, data.objects.countries).features;

      const width = window.innerWidth;
      const height = window.innerHeight;

      const projection = d3.geoNaturalEarth1().scale(width / 5).translate([width / 2, height / 2]);
      const pathGenerator = d3.geoPath().projection(projection);

      const svg = d3.select(svgRef.current)
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('width', width)
        .attr('height', height);

      svg.selectAll('path')
        .data(countries)
        .join('path')
        .attr('d', pathGenerator)
        .attr('fill', '#F37748')
        .attr('stroke', 'none');

      const tooltip = d3.select(tooltipRef.current);

      svg.selectAll('circle')
        .data(pins)
        .join('circle')
        .attr('cx', d => projection(d.coords)[0])
        .attr('cy', d => projection(d.coords)[1])
        .attr('r', 6)
        .attr('class', 'blinking-dot')
        .on('mouseover', (event, d) => {
          tooltip
            .style('opacity', 1)
            .html(`<strong>${d.name}</strong>`);
        })
        .on('mousemove', (event) => {
          tooltip
            .style('left', event.pageX + 10 + 'px')
            .style('top', event.pageY - 20 + 'px');
        })
        .on('mouseout', () => {
          tooltip.style('opacity', 0);
        });
    });
  }, []);

  return (
    <div className="map-container">
      <div ref={tooltipRef} className="tooltip" />
      <svg className="world-map" ref={svgRef}></svg>
    </div>
  );
};

export default Map;
