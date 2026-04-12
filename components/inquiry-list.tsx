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
import { Mail, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface InquiryListProps {
  inquiries: Inquiry[]
  properties: Property[]
}

/**
 * Component for displaying a list of property inquiries.
 * Refined for Luxe aesthetic.
 */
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
    <div className="bg-card rounded-[2rem] border overflow-hidden">
      <Table>
        <TableHeader className='bg-muted/30'>
          <TableRow className="hover:bg-transparent border-b">
            <TableHead className="w-[250px] px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">Sender Information</TableHead>
            <TableHead className='py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60'>Property</TableHead>
            <TableHead className='py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60'>Message</TableHead>
            <TableHead className='py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60'>Received Date</TableHead>
            <TableHead className="text-right px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inquiries.map((inquiry) => (
            <TableRow key={inquiry.id} className="group hover:bg-primary/[0.02] border-b transition-colors">
              <TableCell className="px-8 py-6">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-accent flex items-center justify-center text-primary">
                    <Mail data-icon="inline-start" className="size-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-foreground">{inquiry.userName}</span>
                    <span className="text-xs text-muted-foreground/60 font-light">{inquiry.userEmail}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-6">
                <span className="font-medium text-foreground text-sm hover:text-primary transition-colors cursor-pointer flex items-center gap-2 group/prop">
                  {getPropertyTitle(inquiry.propertyId)}
                  <ArrowRight data-icon="inline-end" className="size-3 opacity-0 group-hover/prop:opacity-100 -translate-x-2 group-hover/prop:translate-x-0 transition-all" />
                </span>
              </TableCell>
              <TableCell className="max-w-[300px] truncate py-6 text-muted-foreground font-light text-sm italic">
                &quot;{inquiry.message}&quot;
              </TableCell>
              <TableCell className="text-muted-foreground/50 py-6 text-sm font-light">
                {formatDate(inquiry.timestamp)}
              </TableCell>
              <TableCell className="text-right px-8 py-6">
                <div className={cn(
                  "inline-flex text-[10px] font-bold px-3 py-1 rounded-full shadow-sm",
                  inquiry.status === 'New' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                )}>
                  {inquiry.status.toUpperCase()}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
