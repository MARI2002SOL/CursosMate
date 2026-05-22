'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Course } from '@/lib/mock-data';
import { motion } from 'framer-motion';
import { Star, Users, Clock } from 'lucide-react';
import Link from 'next/link';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const levelColors = {
    Beginner: 'bg-accent/20 text-accent',
    Intermediate: 'bg-primary/20 text-primary',
    Advanced: 'bg-secondary/20 text-secondary',
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col bg-card border-border hover:border-primary/50 transition-colors overflow-hidden">
        {/* Placeholder Image */}
        <div className="w-full h-40 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-4xl opacity-50">{course.topics[0]?.charAt(0) || '📚'}</div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col gap-3">
          {/* Level Badge */}
          <Badge className={`w-fit ${levelColors[course.level]}`}>
            {course.level}
          </Badge>

          {/* Title and Description */}
          <div>
            <h3 className="font-bold text-lg text-foreground mb-2">{course.title}</h3>
            <p className="text-foreground/60 text-sm line-clamp-2">{course.description}</p>
          </div>

          {/* Topics */}
          <div className="flex flex-wrap gap-1">
            {course.topics.slice(0, 2).map((topic) => (
              <span key={topic} className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded">
                {topic}
              </span>
            ))}
            {course.topics.length > 2 && (
              <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded">
                +{course.topics.length - 2} more
              </span>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-foreground/60 pt-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{course.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{course.students}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{course.duration}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
            <div>
              <span className="text-2xl font-bold text-primary">${course.price}</span>
              {/* <span className="text-sm text-foreground/60"> /course</span> */}
            </div>
            <Link href={`/courses/${course.id}`}>
              <Button className="bg-primary hover:bg-primary/90">
                Comenzar
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
