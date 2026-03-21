import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Inquiry, Property } from '@/lib/mock-data'

interface InquiryListProps {
  inquiries: Inquiry[]
  properties: Property[]
}

export function InquiryList({ inquiries, properties }: InquiryListProps) {
  const getPropertyTitle = (id: string) => {
    return properties.find(p => p.id === id)?.title || 'Unknown Property'
  }

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(dateString))
  }

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[200px]">Sender</TableHead>
            <TableHead>Property</TableHead>
            <TableHead>Message</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inquiries.map((inquiry) => (
            <TableRow key={inquiry.id}>
              <TableCell className="font-medium">
                <div className="flex flex-col">
                  <span>{inquiry.userName}</span>
                  <span className="text-xs text-muted-foreground">{inquiry.userEmail}</span>
                </div>
              </TableCell>
              <TableCell>{getPropertyTitle(inquiry.propertyId)}</TableCell>
              <TableCell className="max-w-[300px] truncate">
                {inquiry.message}
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">
                {formatDate(inquiry.timestamp)}
              </TableCell>
              <TableCell className="text-right">
                <Badge 
                  variant={inquiry.status === 'New' ? 'default' : 'secondary'}
                  className={inquiry.status === 'New' ? 'bg-primary text-white' : ''}
                >
                  {inquiry.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
