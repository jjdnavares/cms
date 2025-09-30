import React, { useState } from 'react';
import { ChevronDown, ChevronUp, PlaySquare } from 'lucide-react';
import type { ApiEndpoint, ApiParameter, ApiResponse } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader } from '../ui/card';

interface ApiEndpointCardProps {
  endpoint: ApiEndpoint;
  onTest?: (endpoint: ApiEndpoint) => void;
}

export function ApiEndpointCard({ endpoint, onTest }: ApiEndpointCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Map HTTP methods to colors
  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-blue-500';
      case 'POST': return 'bg-green-500';
      case 'PUT': return 'bg-amber-500';
      case 'DELETE': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // Mock responses for demonstration purposes
  const mockResponses: ApiResponse[] = [
    {
      status: 200,
      description: 'Success',
      exampleResponse: JSON.stringify({ 
        data: endpoint.method === 'GET' ? [{ id: 1, title: 'Example' }] : { id: 1, title: 'Example' },
        meta: { pagination: { page: 1, pageSize: 25, total: 1 } }
      }, null, 2)
    },
    {
      status: 400,
      description: 'Bad Request',
      exampleResponse: JSON.stringify({ 
        error: { status: 400, name: 'BadRequestError', message: 'Invalid parameters provided' }
      }, null, 2)
    }
  ];

  return (
    <Card className="mb-4 overflow-hidden border-gray-200">
      <CardHeader className="bg-gray-50 p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className={`${getMethodColor(endpoint.method)} text-white px-3 py-1 rounded-md font-mono text-sm mr-3`}>
              {endpoint.method}
            </div>
            <div className="font-mono text-sm">{endpoint.path}</div>
          </div>
          
          <div className="flex items-center space-x-2">
            {onTest && (
              <Button 
                onClick={() => onTest(endpoint)} 
                size="sm"
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <PlaySquare size={16} className="mr-1" />
                Test
              </Button>
            )}
            
            <Button
              variant="ghost" 
              size="sm" 
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label={isExpanded ? 'Collapse' : 'Expand'}
            >
              {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </Button>
          </div>
        </div>
      </CardHeader>
      
      {isExpanded && (
        <CardContent className="p-4">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium mb-2">Description</h3>
              <p className="text-gray-700">{endpoint.description}</p>
            </div>
            
            {endpoint.parameters && endpoint.parameters.length > 0 && (
              <div>
                <h3 className="text-sm font-medium mb-2">Parameters</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Type</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Required</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {endpoint.parameters.map((param, index) => (
                        <tr key={index}>
                          <td className="px-4 py-2 whitespace-nowrap text-sm">{param.name}</td>
                          <td className="px-4 py-2 whitespace-nowrap text-sm">{param.type}</td>
                          <td className="px-4 py-2 whitespace-nowrap text-sm">{param.dataType}</td>
                          <td className="px-4 py-2 whitespace-nowrap text-sm">
                            {param.required ? 'Yes' : 'No'}
                          </td>
                          <td className="px-4 py-2 text-sm">{param.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            <div>
              <h3 className="text-sm font-medium mb-2">Responses</h3>
              <div className="space-y-4">
                {mockResponses.map((response, index) => (
                  <div key={index} className="border rounded-md overflow-hidden">
                    <div className="p-2 bg-gray-50 border-b flex justify-between items-center">
                      <div className="flex items-center">
                        <div className={`px-2 py-1 rounded-md text-xs font-medium ${
                          response.status < 300 ? 'bg-green-100 text-green-700' : 
                          response.status < 400 ? 'bg-blue-100 text-blue-700' : 
                          response.status < 500 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {response.status}
                        </div>
                        <span className="ml-2 text-sm">{response.description}</span>
                      </div>
                    </div>
                    <pre className="p-4 bg-gray-800 text-gray-100 text-xs overflow-x-auto">
                      {response.exampleResponse}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
            
            {endpoint.requiresAuthentication && (
              <div className="p-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-md text-sm">
                This endpoint requires authentication.
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
